<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-[9999] flex items-center justify-center bg-ink-primary/40 p-4 backdrop-blur-xs"
      @click.self="closeModal"
    >
      <div
        class="flex max-h-[85vh] w-full max-w-[540px] flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-modal"
      >
        <!-- Header -->
        <div
          class="flex items-start justify-between border-b border-border px-6 py-4"
        >
          <div>
            <h2 class="text-base font-semibold text-ink-primary">
              Notifications
            </h2>
            <p class="mt-0.5 text-xs text-ink-muted">
              Recent activity and system updates
            </p>
          </div>
          <button
            type="button"
            class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
            aria-label="Close notifications"
            @click="closeModal"
          >
            <i class="fas fa-times text-sm"></i>
          </button>
        </div>

        <!-- Filter Bar -->
        <div class="border-b border-border px-6 py-3">
          <button
            type="button"
            class="flex h-9 w-full cursor-pointer items-center justify-between rounded-md border border-border bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:bg-surface-subtle"
          >
            <span class="flex items-center gap-2">
              <i class="far fa-calendar-alt text-ink-subtle"></i>
              <span>Last 30 Days</span>
            </span>
            <i class="fas fa-chevron-down text-[11px] text-ink-subtle"></i>
          </button>
        </div>

        <!-- Loading State -->
        <div
          v-if="loading"
          class="flex min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center text-sm text-ink-muted"
        >
          <i class="fas fa-circle-notch fa-spin text-xl text-brand-primary"></i>
          <p>Loading notifications...</p>
        </div>

        <!-- Empty State -->
        <div
          v-else-if="notificationStore.notifications.length === 0"
          class="flex min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center text-sm text-ink-muted"
        >
          <i class="fas fa-bell-slash text-2xl text-ink-subtle"></i>
          <p>No notifications</p>
        </div>

        <!-- Notification List -->
        <div v-else class="max-h-[440px] flex-1 overflow-y-auto px-6 py-2">
          <template
            v-for="(group, dateLabel) in groupedNotifications"
            :key="dateLabel"
          >
            <div class="mb-2 mt-4 flex items-center gap-2.5">
              <span
                class="text-[11px] font-semibold tracking-wider text-ink-muted uppercase"
              >
                {{ dateLabel }}
              </span>
              <span
                class="inline-flex items-center rounded-full bg-surface-subtle px-2 py-0.5 text-[11px] font-semibold tabular-nums text-ink-secondary"
              >
                {{ group.length }}
              </span>
              <div class="h-px flex-1 bg-border"></div>
            </div>

            <div
              v-for="notification in group"
              :key="notification.id"
              class="flex cursor-pointer items-start gap-3.5 border-b border-border/70 py-3.5 transition-colors last:border-b-0 hover:bg-canvas/70"
              :class="
                !notification.isRead ? 'rounded-lg bg-brand-soft/40 px-2' : ''
              "
              @click="handleNotificationClick(notification)"
            >
              <div class="relative shrink-0">
                <div
                  class="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-subtle text-ink-muted"
                >
                  <i class="fas fa-user text-xs"></i>
                </div>
                <span
                  v-if="!notification.isRead"
                  class="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-surface bg-brand-primary"
                ></span>
              </div>

              <div class="min-w-0 flex-1">
                <p class="text-sm font-semibold leading-snug text-ink-primary">
                  {{ notification.title }}
                </p>
                <p class="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                  {{ notification.message }}
                </p>
              </div>

              <div class="ml-2 shrink-0 text-xs tabular-nums text-ink-muted">
                {{ formatTime(notification.createdDate) }}
              </div>
            </div>
          </template>
        </div>

        <!-- Footer -->
        <div
          class="flex items-center justify-between border-t border-border bg-canvas px-6 py-3 text-xs text-ink-muted"
        >
          <div class="flex items-center gap-1.5">
            <i class="fas fa-redo text-[10px]"></i>
            <span>Loading older activity...</span>
          </div>
          <div class="tabular-nums">
            Showing {{ notificationStore.notifications.length }} notifications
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
