import { api } from '@/boot/axios';
import { Notification } from '@/composables/notification/notification';
import { notificationService } from '@/composables/notification/notification-service';
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref<Notification[]>([]);
  const unreadCount = ref(0);

  let eventSource: EventSource | null = null;

  const unreadNotifications = computed(() =>
    notifications.value.filter((notification) => !notification.isRead)
  );

  async function loadNotifications() {
    const response = await notificationService.getNotification({
      page: 1,
      size: 20,
    });

    notifications.value = response.content;

    unreadCount.value = notifications.value.filter(
      (notification) => !notification.isRead
    ).length;
  }

  async function loadUnreadCount() {
    const response = await notificationService.getUnreadCount();

    unreadCount.value = response;
  }

  function connectSSE() {
    if (eventSource) {
      return;
    }

    const API_BASE_URL = api.defaults.baseURL;

    eventSource = new EventSource(
      `${api.defaults.baseURL}/api/hcadmin/notifications/stream`,
      {
        withCredentials: true,
      }
    );

    eventSource.addEventListener('notification', (event) => {
      const notification: Notification = JSON.parse(event.data);

      notifications.value.unshift(notification);

      if (!notification.isRead) {
        unreadCount.value++;
      }
    });

    eventSource.onerror = () => {
      eventSource?.close();
      eventSource = null;

      setTimeout(() => {
        connectSSE();
      }, 5000);
    };
  }

  function disconnectSSE() {
    eventSource?.close();
    eventSource = null;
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
