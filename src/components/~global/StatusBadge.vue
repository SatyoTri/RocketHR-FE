<template>
  <span :class="badgeClass">
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

export type StatusBadgeVariant =
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger'
  | 'neutral';

type StatusBadgeSize = 'xs' | 'sm';

const VARIANT_CLASSES: Record<StatusBadgeVariant, string> = {
  brand: 'bg-brand-soft text-brand-action',
  success: 'bg-semantic-success-soft text-semantic-success-ink',
  warning: 'bg-semantic-warning-soft text-semantic-warning-ink',
  danger: 'bg-semantic-danger-soft text-semantic-danger-ink',
  neutral: 'bg-surface-subtle text-ink-secondary',
};

const SIZE_CLASSES: Record<StatusBadgeSize, string> = {
  xs: 'px-2 py-0.5 text-[10px] font-bold',
  sm: 'px-2.5 py-0.5 text-[11px] font-semibold',
};

const props = withDefaults(
  defineProps<{
    variant?: StatusBadgeVariant;
    size?: StatusBadgeSize;
    uppercase?: boolean;
    tabularNums?: boolean;
  }>(),
  {
    variant: 'brand',
    size: 'sm',
    uppercase: false,
    tabularNums: false,
  }
);

const badgeClass = computed(() => [
  'inline-flex items-center rounded-full leading-tight',
  VARIANT_CLASSES[props.variant],
  SIZE_CLASSES[props.size],
  props.uppercase ? 'uppercase tracking-wide' : '',
  props.tabularNums ? 'tabular-nums' : '',
]);
</script>
