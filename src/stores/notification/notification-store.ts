import { api } from '@/boot/axios';
import { notificationService } from '@/composables/notification/notification-service';
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useAuthStore } from '../authentication/auth-store';
import type { Notification } from '@/composables/notification/notification';

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref<Notification[]>([]);
  const unreadCount = ref(0);

  const unreadNotifications = computed(() =>
    notifications.value.filter((notification) => !notification.isRead)
  );

  async function loadNotifications() {
    const response = await notificationService.getNotification({
      page: 0,
      size: 20,
    });

    notifications.value = response.data.content ?? [];
  }

  async function loadUnreadCount() {
    const response = await notificationService.getUnreadCount();

    unreadCount.value = response.count;
  }

  const authStore = useAuthStore();

  let abortController: AbortController | null = null;

  let reconnectTimeout: ReturnType<typeof setTimeout> | null = null;

  let manuallyDisconnected = false;

  async function connectSSE() {
    if (abortController) {
      console.log('SSE already connected');
      return;
    }

    const token = await authStore.ensureValidAccessToken();

    if (!token) {
      return;
    }

    manuallyDisconnected = false;

    abortController = new AbortController();

    try {
      const response = await fetch(
        `${api.defaults.baseURL}/api/hcadmin/notifications/stream`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'text/event-stream',
          },
          signal: abortController.signal,
        }
      );

      if (response.status === 401) {
        await authStore.refreshAccessToken().catch(() => {});
        throw new Error('SSE connection unauthorized (401)');
      }

      if (!response.ok) {
        throw new Error(`SSE connection failed: ${response.status}`);
      }

      if (!response.body) {
        throw new Error('SSE response body is empty');
      }

      console.log('Notification SSE connected');

      const reader = response.body.getReader();

      const decoder = new TextDecoder();

      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();

        if (done) {
          console.log('Notification SSE connection closed');

          break;
        }

        buffer += decoder.decode(value, {
          stream: true,
        });

        const events = buffer.split(/\r?\n\r?\n/);

        buffer = events.pop() ?? '';

        for (const event of events) {
          handleSSEEvent(event);
        }
      }
    } catch (error) {
      if ((error as Error).name === 'AbortError') {
        console.log('Notification SSE aborted');

        return;
      }

      console.error('Notification SSE error:', error);
    } finally {
      abortController = null;
    }

    if (!manuallyDisconnected) {
      scheduleReconnect();
    }
  }

  function scheduleReconnect() {
    if (reconnectTimeout) {
      return;
    }

    console.log('Notification SSE reconnecting in 5 seconds...');

    reconnectTimeout = setTimeout(() => {
      reconnectTimeout = null;

      connectSSE();
    }, 5000);
  }

  function handleSSEEvent(event: string) {
    let eventName = 'message';
    let data = '';

    for (const line of event.split(/\r?\n/)) {
      if (line.startsWith('event:')) {
        eventName = line.substring(6).trim();
      }

      if (line.startsWith('data:')) {
        data += line.substring(5).trim();
      }
    }

    console.log('SSE EVENT:', {
      eventName,
      data,
    });

    /**
     * Initial connection event
     */
    if (eventName === 'CONNECTED') {
      console.log('Notification SSE connected successfully');

      return;
    }

    /**
     * New notification
     */
    if (eventName === 'notifications' && data) {
      try {
        const notification: Notification = JSON.parse(data);

        console.log('New notification received:', notification);

        /**
         * Hindari duplicate notification
         * kalau misalnya event terkirim ulang.
         */
        const exists = notifications.value.some(
          (item) => item.id === notification.id
        );

        if (!exists) {
          notifications.value.unshift(notification);
        }

        /**
         * Increment unread count
         */
        if (!notification.isRead && !exists) {
          unreadCount.value++;
        }

        console.log('Unread count:', unreadCount.value);
      } catch (error) {
        console.error('Failed to parse notification SSE data:', error);
      }
    }
  }

  function disconnectSSE() {
    console.log('Disconnecting notification SSE');

    manuallyDisconnected = true;

    if (reconnectTimeout) {
      clearTimeout(reconnectTimeout);

      reconnectTimeout = null;
    }

    abortController?.abort();

    abortController = null;
  }

  async function markAsRead(id: string) {
    await notificationService.markAsRead(id);

    const notification = notifications.value.find((item) => item.id === id);

    if (notification && !notification.isRead) {
      notification.isRead = true;

      unreadCount.value = Math.max(0, unreadCount.value - 1);
    }
  }

  return {
    notifications,
    unreadCount,
    unreadNotifications,

    loadNotifications,
    loadUnreadCount,

    connectSSE,
    disconnectSSE,

    markAsRead,
  };
});
