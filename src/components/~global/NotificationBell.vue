<template>
  <div ref="containerRef" class="notification-wrapper">
    <button
      class="button is-white notification-button"
      type="button"
      @click="toggleDropdown"
    >
      <span class="icon">
        <i class="fas fa-bell"></i>
      </span>

      <span v-if="notificationStore.unreadCount > 0" class="notification-badge">
        {{
          notificationStore.unreadCount > 99
            ? '99+'
            : notificationStore.unreadCount
        }}
      </span>
    </button>

    <div v-if="isOpen" class="notification-dropdown box">
      <div class="notification-header">
        <div>
          <p class="has-text-weight-semibold mb-0">Notifications</p>

          <p
            v-if="notificationStore.unreadCount > 0"
            class="is-size-7 has-text-grey"
          >
            {{ notificationStore.unreadCount }} unread
          </p>
        </div>

        <button
          v-if="notificationStore.unreadCount > 0"
          class="button is-small is-text"
          type="button"
          @click="markAllAsRead"
        >
          Mark all as read
        </button>
      </div>

      <hr class="my-2" />

      <!-- Loading -->
      <div v-if="loading" class="notification-empty">
        <span class="icon is-medium">
          <i class="fas fa-spinner fa-spin"></i>
        </span>

        <p class="mt-2 has-text-grey">Loading notifications...</p>
      </div>

      <!-- Empty -->
      <div
        v-else-if="notificationStore.notifications.length === 0"
        class="notification-empty"
      >
        <span class="icon is-large has-text-grey-light">
          <i class="fas fa-bell-slash fa-2x"></i>
        </span>

        <p class="mt-2 has-text-grey">No notifications</p>
      </div>

      <!-- Notification list -->
      <div v-else class="notification-list">
        <div
          v-for="notification in notificationStore.notifications"
          :key="notification.id"
          class="notification-item"
          :class="{
            'is-unread': !notification.isRead,
          }"
          @click="handleNotificationClick(notification)"
        >
          <div class="notification-icon">
            <span
              class="icon"
              :class="getNotificationIconClass(notification.type)"
            >
              <i :class="getNotificationIcon(notification.type)"></i>
            </span>
          </div>

          <div class="notification-content">
            <p
              class="notification-title"
              :class="{
                'has-text-weight-semibold': !notification.isRead,
              }"
            >
              {{ notification.title }}
            </p>

            <p class="notification-message">
              {{ notification.message }}
            </p>

            <p class="notification-date">
              {{ formatDate(notification.createdDate) }}
            </p>
          </div>

          <div
            v-if="!notification.isRead"
            class="notification-unread-dot"
          ></div>
        </div>
      </div>
    </div>

    <!-- Toast Notifications Container -->
    <Teleport to="body">
      <div class="toast-container">
        <transition-group name="toast-fade">
          <div v-for="toast in toasts" :key="toast.id" class="box toast-item">
            <button
              class="delete is-small toast-close"
              @click="removeToast(toast.id)"
            ></button>
            <div class="toast-content">
              <span class="icon has-text-info mr-2">
                <i class="fas fa-info-circle"></i>
              </span>
              <div>
                <p class="has-text-weight-bold is-size-7">{{ toast.title }}</p>
                <p class="is-size-7 has-text-grey">{{ toast.message }}</p>
              </div>
            </div>
          </div>
        </transition-group>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

import { useNotificationStore } from '@/stores/notification/notification-store';
import type { Notification } from '@/composables/notification/notification';

const router = useRouter();
const notificationStore = useNotificationStore();

const isOpen = ref(false);
const loading = ref(false);
const containerRef = ref<HTMLElement | null>(null);

// Toast state & interfaces
interface Toast {
  id: number;
  title: string;
  message: string;
}

const toasts = ref<Toast[]>([]);
let toastCounter = 0;

// Fungsi menampilkan toast
const showToast = (title: string, message: string) => {
  const id = toastCounter++;
  toasts.value.push({ id, title, message });

  // Hapus toast otomatis setelah 5 detik
  setTimeout(() => {
    removeToast(id);
  }, 5000);
};

// Fungsi menghapus toast
const removeToast = (id: number) => {
  toasts.value = toasts.value.filter((t) => t.id !== id);
};

// Pantau perubahan unreadCount
watch(
  () => notificationStore.unreadCount,
  (newCount, oldCount) => {
    // Jika jumlah belum dibaca bertambah
    if (newCount > oldCount) {
      // Coba ambil data notifikasi terbaru jika ada di array (index 0)
      const latestNotification = notificationStore.notifications?.[0];

      if (latestNotification && !latestNotification.isRead) {
        showToast(latestNotification.title, latestNotification.message);
      } else {
        // Fallback text jika array notifications belum dimuat
        showToast('Notifikasi Baru', 'Anda menerima pemberitahuan baru.');
      }
    }
  }
);

const toggleDropdown = async () => {
  isOpen.value = !isOpen.value;

  if (isOpen.value && notificationStore.notifications.length === 0) {
    loading.value = true;

    try {
      await notificationStore.loadNotifications();
    } finally {
      loading.value = false;
    }
  }
};

const handleOutsideClick = (event: MouseEvent) => {
  if (!containerRef.value) return;

  const target = event.target as Node;

  if (!containerRef.value.contains(target)) {
    isOpen.value = false;
  }
};

const handleNotificationClick = async (notification: Notification) => {
  if (!notification.isRead) {
    try {
      await notificationStore.markAsRead(notification.id);
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  }

  isOpen.value = false;

  if (notification.type === 'EXPORT_REPORT' && notification.referenceId) {
    router.push({
      name: 'report-export',
      query: {
        taskId: notification.referenceId,
      },
    });

    return;
  }
};

const markAllAsRead = async () => {
  const unreadNotifications = notificationStore.unreadNotifications;

  await Promise.all(
    unreadNotifications.map((notification) =>
      notificationStore.markAsRead(notification.id)
    )
  );
};

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'EXPORT_REPORT':
      return 'fas fa-file-excel';
    case 'SUCCESS':
      return 'fas fa-check-circle';
    case 'WARNING':
      return 'fas fa-exclamation-triangle';
    case 'ERROR':
      return 'fas fa-times-circle';
    default:
      return 'fas fa-bell';
  }
};

const getNotificationIconClass = (type: string) => {
  switch (type) {
    case 'EXPORT_REPORT':
      return 'has-text-success';
    case 'SUCCESS':
      return 'has-text-success';
    case 'WARNING':
      return 'has-text-warning';
    case 'ERROR':
      return 'has-text-danger';
    default:
      return 'has-text-info';
  }
};

const formatDate = (date?: string) => {
  if (!date) return '';

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

onMounted(async () => {
  document.addEventListener('click', handleOutsideClick);

  try {
  } catch (error) {
    console.error('Failed to load unread notification count:', error);
  }
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleOutsideClick);
});
</script>

<style scoped>
/* (Style bawaan yang sudah ada tetap dipertahankan) */
.notification-wrapper {
  position: relative;
}

.notification-button {
  position: relative;
  border: none;
  box-shadow: none;
  height: 40px;
  width: 40px;
  padding: 0;
}

.notification-button:hover {
  background-color: var(--color-grey-50);
}

.notification-badge {
  position: absolute;
  top: 2px;
  right: 1px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background-color: var(--color-red-500);
  color: white;
  font-size: var(--font-size-c3);
  font-weight: var(--font-weight-semibold);
  border: 2px solid white;
}

.notification-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 380px;
  max-width: calc(100vw - 32px);
  padding: 0;
  z-index: 1000;
  background: white;
  border: 1px solid var(--color-grey-200);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.notification-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
}

.notification-list {
  max-height: 420px;
  overflow-y: auto;
}

.notification-item {
  position: relative;
  display: flex;
  gap: 12px;
  padding: 14px 16px;
  cursor: pointer;
  border-bottom: 1px solid var(--color-grey-100);
}

.notification-item:hover {
  background-color: var(--color-grey-50);
}

.notification-item.is-unread {
  background-color: var(--color-blue-50);
}

.notification-icon {
  flex-shrink: 0;
}

.notification-icon .icon {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background-color: var(--color-grey-50);
}

.notification-content {
  min-width: 0;
  flex: 1;
}

.notification-title {
  margin: 0;
  font-size: var(--font-size-b2);
  color: var(--color-primary-800);
}

.notification-message {
  margin: 4px 0 0;
  font-size: var(--font-size-b3);
  line-height: 1.4;
  color: var(--color-grey-500);
  word-break: break-word;
}

.notification-date {
  margin: 6px 0 0;
  font-size: var(--font-size-c2);
  color: var(--color-grey-400);
}

.notification-unread-dot {
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  margin-top: 6px;
  border-radius: 50%;
  background-color: var(--color-blue-600);
}

.notification-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 180px;
  padding: 24px;
  text-align: center;
}

/* =========================================
   STYLE TAMBAHAN UNTUK TOAST NOTIFICATION
========================================= */
.toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 12px;
  pointer-events: none; /* Agar tidak menghalangi klik area belakang jika kosong */
}

.toast-item {
  position: relative;
  width: 300px;
  padding: 12px 16px;
  background-color: white;
  border-left: 4px solid var(--color-blue-600); /* Warna garis indikator info */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  pointer-events: auto; /* Aktifkan klik pada box ini sendiri */
  border-radius: var(--radius-control);
}

.toast-content {
  display: flex;
  align-items: flex-start;
}

.toast-close {
  position: absolute;
  top: 8px;
  right: 8px;
  background-color: transparent;
}

.toast-close:hover {
  background-color: rgba(10, 10, 10, 0.2);
}

/* Animasi Fade & Slide */
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.3s ease;
}

.toast-fade-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-fade-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
