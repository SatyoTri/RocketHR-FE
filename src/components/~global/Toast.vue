<template>
  <div class="toast-container">
    <TransitionGroup name="toast">
      <div
        v-for="notif in notifications"
        :key="notif.id"
        class="toast-card"
        :class="getToastClass(notif.type)"
      >
        <!-- Icon Kiri -->
        <div class="toast-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polygon
              points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            />
          </svg>
        </div>

        <!-- Konten Toast -->
        <div class="toast-content">
          <div v-if="notif.title" class="toast-title">{{ notif.title }}</div>
          <div class="toast-description">{{ notif.message }}</div>

          <!-- Tombol Aksi (Opsional) -->
          <div
            v-if="notif.actions && notif.actions.length"
            class="toast-actions"
          >
            <button
              v-for="(action, index) in notif.actions"
              :key="index"
              :class="
                action.style === 'secondary' ? 'btn-secondary' : 'btn-primary'
              "
              @click="handleAction(action, notif.id)"
            >
              {{ action.label }}
            </button>
          </div>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useNotify, type NotificationAction } from '@/composables/notify';

const { notifications, removeNotify } = useNotify();

const getToastClass = (type: string) => {
  if (type === 'positive' || type === 'success') return 'toast-success';
  if (type === 'error' || type === 'danger') return 'toast-danger';
  if (type === 'warning') return 'toast-warning';
  if (type === 'info') return 'toast-info';
  return 'toast-default';
};

const handleAction = (action: NotificationAction, id: number) => {
  if (action.onClick) {
    action.onClick();
  }
  removeNotify(id);
};
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px; /* Diubah dari left: 50% menjadi right: 20px */
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 320px;
  max-width: 420px;
  pointer-events: none;
  /* Hapus transform: translateX(-50%); */
}

.toast-card {
  pointer-events: auto;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border-radius: 12px;
  border: 1.5px solid currentColor;
  background-color: #fff;
  transition: all 0.3s ease;
}

.toast-default {
  background-color: #f8f9fa;
  border-color: #6c757d;
  color: #495057;
}

.toast-success {
  background-color: #f0fdf4;
  border-color: #4ade80;
  color: #16a34a;
}

.toast-info {
  background-color: #f0f9ff;
  border-color: #38bdf8;
  color: #0284c7;
}

.toast-warning {
  background-color: #fffbeb;
  border-color: #facc15;
  color: #d97706;
}

.toast-danger {
  background-color: #fef2f2;
  border-color: #f87171;
  color: #dc2626;
}

.toast-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
}

.toast-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.toast-title {
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1.2;
}

.toast-description {
  font-size: 0.875rem;
  color: #6b7280;
}

.toast-actions {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-top: 8px;
}

.toast-actions button {
  background: none;
  border: none;
  padding: 0;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.toast-actions .btn-primary {
  color: inherit;
}

.toast-actions .btn-secondary {
  color: #9ca3af;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-enter-from {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}

.toast-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}
</style>
