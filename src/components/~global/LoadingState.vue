<template>
  <div
    :class="containerClass"
    role="status"
    aria-live="polite"
  >
    <i
      class="fas fa-circle-notch fa-spin text-brand-primary"
      :class="iconSizeClass"
      aria-hidden="true"
    ></i>
    <p v-if="message" class="text-xs font-medium text-ink-muted">
      {{ message }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

type LoadingVariant = 'inline' | 'card';
type LoadingSize = 'sm' | 'md' | 'lg';

const props = withDefaults(
  defineProps<{
    message?: string;
    variant?: LoadingVariant;
    size?: LoadingSize;
  }>(),
  {
    message: 'Loading data...',
    variant: 'inline',
    size: 'md',
  }
);

const containerClass = computed(() => {
  const paddingClass =
    props.size === 'lg'
      ? 'py-16 gap-2.5'
      : props.size === 'sm'
        ? 'py-6 gap-1.5'
        : 'py-12 gap-2';

  const base = `flex flex-col items-center justify-center text-ink-muted ${paddingClass}`;

  if (props.variant === 'card') {
    return `${base} rounded-2xl border border-border bg-surface shadow-card`;
  }

  return base;
});

const iconSizeClass = computed(() => {
  if (props.size === 'lg') return 'text-2xl';
  if (props.size === 'sm') return 'text-base';
  return 'text-xl';
});
</script>
