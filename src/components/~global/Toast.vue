<template>
  <div class="toast-container">
    <TransitionGroup name="toast">
      <div
        v-for="notif in notifications"
        :key="notif.id"
        class="notification is-light"
        :class="getBulmaClass(notif.type)"
      >
        <button class="delete" @click="removeNotify(notif.id)"></button>
        {{ notif.message }}
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useNotify } from '@/composables/notify';

const { notifications, removeNotify } = useNotify();

const getBulmaClass = (type: string) => {
  if (type === 'positive' || type === 'success') return 'is-success';
  if (type === 'error' || type === 'danger') return 'is-danger';
  if (type === 'warning') return 'is-warning';
  return 'is-info';
};
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;

  display: flex;
  flex-direction: column;
  gap: 10px;

  min-width: 300px;
  max-width: 400px;

  pointer-events: none;
}

.toast-container .notification {
  pointer-events: auto;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateY(-30px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}
</style>
