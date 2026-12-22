<template>
  <div
    class="pointer-events-none fixed top-5 right-5 z-[9999] flex min-w-[320px] max-w-[420px] flex-col gap-3"
  >
    <TransitionGroup name="toast">
      <div
        v-for="notif in notifications"
        :key="notif.id"
        class="pointer-events-auto flex items-start gap-3 rounded-xl border bg-surface p-4 shadow-popover transition-all duration-200"
        :class="getToastClasses(notif.type).card"
      >
        <!-- Status Icon -->
        <div
          class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
          :class="getToastClasses(notif.type).iconWrap"
        >
          <svg
            v-if="notif.type === 'positive' || notif.type === 'success'"
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <svg
            v-else-if="notif.type === 'error' || notif.type === 'danger'"
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="m15 9-6 6M9 9l6 6" />
          </svg>
          <svg
            v-else-if="notif.type === 'warning'"
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 9v4M12 17h.01" />
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
          </svg>
          <svg
            v-else
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
        </div>

        <!-- Toast Content -->
        <div class="flex min-w-0 flex-1 flex-col gap-1">
          <div
            v-if="notif.title"
            class="text-sm font-semibold leading-snug text-ink-primary"
          >
            {{ notif.title }}
          </div>
          <div class="text-xs leading-relaxed text-ink-secondary">
            {{ notif.message }}
          </div>

          <div
            v-if="notif.actions && notif.actions.length"
            class="mt-2 flex items-center gap-3"
          >
            <button
              v-for="(action, index) in notif.actions"
              :key="index"
              type="button"
              class="cursor-pointer text-xs font-semibold transition-colors"
              :class="
                action.style === 'secondary'
                  ? 'text-ink-muted hover:text-ink-primary'
                  : 'text-brand-primary hover:text-brand-hover'
              "
              @click="handleAction(action, notif.id)"
            >
              {{ action.label }}
            </button>
          </div>
        </div>

        <!-- Dismiss button -->
        <button
          type="button"
          class="shrink-0 cursor-pointer rounded-md p-1 text-ink-subtle transition-colors hover:bg-surface-subtle hover:text-ink-secondary"
          aria-label="Close notification"
          @click="removeNotify(notif.id)"
        >
          <svg
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useNotify, type NotificationAction } from '@/composables/notify';

const { notifications, removeNotify } = useNotify();

const getToastClasses = (type: string) => {
  if (type === 'positive' || type === 'success') {
    return {
      card: 'border-semantic-success-border bg-surface',
      iconWrap: 'bg-semantic-success-soft text-semantic-success-ink',
    };
  }
  if (type === 'error' || type === 'danger') {
    return {
      card: 'border-semantic-danger-border bg-surface',
      iconWrap: 'bg-semantic-danger-soft text-semantic-danger-ink',
    };
  }
  if (type === 'warning') {
    return {
      card: 'border-semantic-warning-border bg-surface',
      iconWrap: 'bg-semantic-warning-soft text-semantic-warning-ink',
    };
  }
  if (type === 'info') {
    return {
      card: 'border-semantic-info-border bg-surface',
      iconWrap: 'bg-semantic-info-soft text-semantic-info-ink',
    };
  }
  return {
    card: 'border-border bg-surface',
    iconWrap: 'bg-surface-subtle text-ink-secondary',
  };
};

const handleAction = (action: NotificationAction, id: number) => {
  if (action.onClick) {
    action.onClick();
  }
  removeNotify(id);
};
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-12px) scale(0.96);
}
</style>
