<template>
  <Teleport to="body">
    <!-- Overlay Modal -->
    <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
      <!-- Panel Notifikasi (Desain sama seperti sebelumnya) -->
      <div class="notification-panel">
        <!-- Header -->
        <div class="panel-header">
          <div class="header-titles">
            <h2 class="panel-title">
              <span class="highlight">Notif</span>ication
            </h2>
            <p class="panel-subtitle">Deskripsi</p>
          </div>
          <button class="close-btn" @click="closeModal">
            <i class="fas fa-times"></i>
          </button>
        </div>

        <!-- Filter Bar -->
        <div class="panel-filter-container">
          <button class="filter-dropdown-btn">
            <span class="filter-left">
              <i class="far fa-minus-square filter-icon"></i>
              Last 30 Days
            </span>
            <i class="fas fa-chevron-down filter-caret"></i>
          </button>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="notification-empty">
          <span class="icon is-medium">
            <i class="fas fa-spinner fa-spin"></i>
          </span>
          <p class="mt-2 has-text-grey">Loading notifications...</p>
        </div>

        <!-- Empty State -->
        <div
          v-else-if="notificationStore.notifications.length === 0"
          class="notification-empty"
        >
          <span class="icon is-large has-text-grey-light">
            <i class="fas fa-bell-slash fa-2x"></i>
          </span>
          <p class="mt-2 has-text-grey">No notifications</p>
        </div>

        <!-- List Notifikasi -->
        <div v-else class="panel-body">
          <template
            v-for="(group, dateLabel) in groupedNotifications"
            :key="dateLabel"
          >
            <div class="date-group-header">
              <span class="date-label">{{ dateLabel }}</span>
              <span class="date-badge">{{ group.length }}</span>
              <div class="date-divider"></div>
            </div>

            <div
              v-for="notification in group"
              :key="notification.id"
              class="notification-item"
              :class="{ 'is-unread': !notification.isRead }"
              @click="handleNotificationClick(notification)"
            >
              <div class="avatar-container">
                <div class="avatar">
                  <i class="fas fa-user"></i>
                </div>
                <span class="status-dot"></span>
              </div>
              <div class="notification-content">
                <p class="main-text">
                  <span class="has-text-weight-bold">{{
                    notification.title
                  }}</span>
                </p>
                <p class="sub-text">{{ notification.message }}</p>
              </div>
              <div class="notification-time">
                {{ formatTime(notification.createdDate) }}
              </div>
            </div>
          </template>
        </div>

        <!-- Footer -->
        <div class="panel-footer">
          <div class="footer-left">
            <i class="fas fa-redo footer-icon"></i>
            <span>Loading older activity...</span>
          </div>
          <div class="footer-right">
            Showing {{ notificationStore.notifications.length }} of 126 - Scroll
            for more
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useNotificationStore } from '@/stores/notification/notification-store';
import type { Notification } from '@/composables/notification/notification';

// Menggunakan Props untuk mengontrol open/close dari luar (Layout)
const props = defineProps<{ isOpen: boolean }>();
const emit = defineEmits(['close']);

const router = useRouter();
const notificationStore = useNotificationStore();
const loading = ref(false);

const closeModal = () => {
  emit('close');
};

// Ambil notifikasi saat modal terbuka
watch(
  () => props.isOpen,
  async (newVal) => {
    if (newVal && notificationStore.notifications.length === 0) {
      loading.value = true;
      try {
        await notificationStore.loadNotifications();
      } finally {
        loading.value = false;
      }
    }
  }
);

const groupedNotifications = computed(() => {
  const groups: Record<string, Notification[]> = {};

  notificationStore.notifications.forEach((notif) => {
    const date = new Date(notif.createdDate || Date.now());
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const isToday = date.toDateString() === today.toDateString();
    const isYesterday = date.toDateString() === yesterday.toDateString();

    const monthNames = [
      'JAN',
      'FEB',
      'MAR',
      'APR',
      'MAY',
      'JUN',
      'JUL',
      'AUG',
      'SEP',
      'OCT',
      'NOV',
      'DEC',
    ];
    const formattedDate = `${monthNames[date.getMonth()]} ${date.getDate()}`;

    let label = '';
    if (isToday) {
      label = `TODAY - ${formattedDate}`;
    } else if (isYesterday) {
      label = `YESTERDAY - ${formattedDate}`;
    } else {
      label = formattedDate;
    }

    if (!groups[label]) {
      groups[label] = [];
    }
    groups[label].push(notif);
  });

  return groups;
});

const handleNotificationClick = async (notification: Notification) => {
  if (!notification.isRead) {
    try {
      await notificationStore.markAsRead(notification.id);
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  }

  closeModal();

  if (notification.type === 'EXPORT_REPORT' && notification.referenceId) {
    router.push({
      name: 'report-export',
      query: { taskId: notification.referenceId },
    });
  }
};

const formatTime = (dateStr?: string) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
};
</script>

<style scoped>
/* Overlay Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(17, 24, 39, 0.4); /* Gelap transparan */
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  backdrop-filter: blur(2px); /* Opsional: efek blur latar belakang */
}

/* Panel Utama - Modal di tengah */
.notification-panel {
  position: relative;
  width: 540px;
  max-width: 90vw;
  max-height: 85vh; /* Mencegah modal melebihi tinggi layar */
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: modalFadeIn 0.2s ease-out;
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Header */
.panel-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #f3f4f6;
}

.panel-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #111827;
}

.highlight {
  background-color: #fde047; /* Warna kuning */
  padding: 0 2px;
  border-radius: 2px;
}

.panel-subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  color: #6b7280;
}

.close-btn {
  background: none;
  border: none;
  font-size: 18px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
}
.close-btn:hover {
  color: #111827;
}

/* Filter */
.panel-filter-container {
  padding: 12px 24px;
  border-bottom: 1px solid #f3f4f6;
}

.filter-dropdown-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 14px;
  color: #4b5563;
  cursor: pointer;
}

.filter-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-icon {
  color: #9ca3af;
  font-size: 16px;
}

.filter-caret {
  color: #d1d5db;
  font-size: 12px;
}

/* Body / List */
.panel-body {
  max-height: 450px;
  overflow-y: auto;
  padding: 0 24px;
}

.date-group-header {
  display: flex;
  align-items: center;
  margin: 20px 0 12px;
}

.date-label {
  font-size: 11px;
  font-weight: 700;
  color: #4b5563;
  letter-spacing: 0.5px;
}

.date-badge {
  background-color: #f3f4f6;
  color: #4b5563;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 12px;
  margin: 0 12px;
}

.date-divider {
  flex: 1;
  height: 1px;
  background-color: #f3f4f6;
}

/* Items */
.notification-item {
  display: flex;
  align-items: flex-start;
  padding: 16px 0;
  border-bottom: 1px solid #f3f4f6;
  cursor: pointer;
}

.notification-item:last-child {
  border-bottom: none;
}

.avatar-container {
  position: relative;
  margin-right: 16px;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #f3f4f6;
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
}

.status-dot {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 10px;
  height: 10px;
  background-color: #22c55e; /* Hijau online */
  border: 2px solid white;
  border-radius: 50%;
}

.notification-content {
  flex: 1;
  min-width: 0;
}

.main-text {
  margin: 0;
  font-size: 14px;
  color: #374151;
  line-height: 1.4;
}

.sub-text {
  margin: 4px 0 0;
  font-size: 13px;
  color: #9ca3af;
}

.notification-time {
  font-size: 12px;
  color: #9ca3af;
  margin-left: 16px;
  white-space: nowrap;
}

/* Footer */
.panel-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background-color: #f9fafb;
  border-top: 1px solid #f3f4f6;
  font-size: 12px;
  color: #6b7280;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 6px;
}

.footer-icon {
  font-size: 10px;
}

/* Empty & Loading State */
.notification-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  padding: 24px;
  text-align: center;
}

/* Toast */
.toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 12px;
  pointer-events: none;
}
.toast-item {
  position: relative;
  width: 300px;
  padding: 12px 16px;
  background-color: white;
  border-left: 4px solid #2563eb;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  pointer-events: auto;
  border-radius: 6px;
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
