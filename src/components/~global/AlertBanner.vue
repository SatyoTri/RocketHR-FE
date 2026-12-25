<template>
  <div :class="containerClass" role="alert">
    <div class="flex min-w-0 flex-1 items-start gap-2.5">
      <i
        v-if="resolvedIcon"
        :class="[resolvedIcon, 'mt-0.5 shrink-0']"
        aria-hidden="true"
      ></i>
      <div class="min-w-0 flex-1 space-y-0.5">
        <p v-if="title" class="font-semibold">{{ title }}</p>
        <p v-if="message">{{ message }}</p>
        <slot />
      </div>
    </div>

    <div v-if="$slots.action || dismissible" class="flex shrink-0 items-center gap-2">
      <slot name="action" />
      <button
        v-if="dismissible"
        type="button"
        aria-label="Dismiss alert"
        class="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100"
        @click="$emit('dismiss')"
      >
        <i class="fas fa-times text-xs" aria-hidden="true"></i>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

export type AlertBannerVariant = 'info' | 'success' | 'warning' | 'danger';

const VARIANT_CLASSES: Record<AlertBannerVariant, string> = {
  info: 'border-semantic-info-border bg-semantic-info-soft text-semantic-info-ink',
  success:
    'border-semantic-success-border bg-semantic-success-soft text-semantic-success-ink',
  warning:
    'border-semantic-warning-border bg-semantic-warning-soft text-semantic-warning-ink',
  danger:
    'border-semantic-danger-border bg-semantic-danger-soft text-semantic-danger-ink',
};

const DEFAULT_ICONS: Record<AlertBannerVariant, string> = {
  info: 'fas fa-info-circle',
  success: 'fas fa-check-circle',
  warning: 'fas fa-exclamation-triangle',
  danger: 'fas fa-exclamation-circle',
};

const props = withDefaults(
  defineProps<{
    variant?: AlertBannerVariant;
    title?: string;
    message?: string;
    icon?: string;
    hideIcon?: boolean;
    dismissible?: boolean;
  }>(),
  {
    variant: 'info',
    title: '',
    message: '',
    icon: '',
    hideIcon: false,
    dismissible: false,
  }
);

defineEmits<{
  (e: 'dismiss'): void;
}>();

const containerClass = computed(() => [
  'flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium',
  VARIANT_CLASSES[props.variant],
]);

const resolvedIcon = computed(() => {
  if (props.hideIcon) return '';
  return props.icon || DEFAULT_ICONS[props.variant];
});
</script>
