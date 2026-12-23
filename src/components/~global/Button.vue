<template>
  <button
    v-if="canAccess"
    v-bind="$attrs"
    :type="type"
    :class="buttonClasses"
    :disabled="disabled || loading"
  >
    <!-- Loading Spinner -->
    <svg
      v-if="loading"
      class="h-4 w-4 shrink-0 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="3.5"
      />
      <path
        class="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
      />
    </svg>

    <span
      v-if="(iconLeft || iconLeftComponent) && !loading"
      class="inline-flex shrink-0 items-center justify-center"
    >
      <component
        v-if="iconLeftComponent"
        :is="iconLeftComponent"
        :width="iconSize"
        :height="iconSize"
      />
      <i v-else :class="iconLeft" aria-hidden="true"></i>
    </span>

    <span v-if="$slots.default" class="inline-flex items-center truncate">
      <slot />
    </span>

    <span
      v-if="(iconRight || iconRightComponent) && !loading"
      class="inline-flex shrink-0 items-center justify-center"
    >
      <component
        v-if="iconRightComponent"
        :is="iconRightComponent"
        :width="iconSize"
        :height="iconSize"
      />
      <i v-else :class="iconRight" aria-hidden="true"></i>
    </span>
  </button>
</template>

<script setup lang="ts">
import { usePermission } from '@/composables/permission';
import { computed, type Component } from 'vue';

defineOptions({
  inheritAttrs: false,
});

type ButtonColor =
  | 'primary'
  | 'secondary'
  | 'link'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'white'
  | 'light'
  | 'dark'
  | 'text'
  | 'ghost';

type ButtonSize = '' | 'small' | 'medium' | 'large';
type ButtonType = 'button' | 'submit' | 'reset';

interface Props {
  color?: ButtonColor;
  size?: ButtonSize;
  type?: ButtonType;
  iconLeft?: string;
  iconRight?: string;
  iconLeftComponent?: Component;
  iconRightComponent?: Component;
  loading?: boolean;
  disabled?: boolean;
  outlined?: boolean;
  light?: boolean;
  rounded?: boolean;
  fullwidth?: boolean;
  permission?: string;
}

const props = withDefaults(defineProps<Props>(), {
  color: 'primary',
  size: '',
  type: 'button',
  iconLeft: '',
  iconRight: '',
  loading: false,
  disabled: false,
  outlined: false,
  light: false,
  rounded: false,
  fullwidth: false,
});

const iconSize = computed(() => {
  if (props.size === 'small') return 15;
  if (props.size === 'large') return 20;
  return 17;
});

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'small':
      return 'h-8 px-3 text-xs gap-1.5';
    case 'medium':
      return 'h-10 px-4 text-sm gap-2';
    case 'large':
      return 'h-11 px-5 text-base gap-2';
    default:
      return 'h-9 px-3.5 text-sm gap-2';
  }
});

const variantClasses = computed(() => {
  const { color, outlined, light } = props;

  if (color === 'ghost' || color === 'text') {
    return 'border-transparent bg-transparent text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary active:bg-border/60';
  }

  if (color === 'link') {
    return 'border-transparent bg-transparent px-2 text-brand-primary hover:text-brand-hover hover:underline active:text-brand-active';
  }

  if (color === 'secondary' || color === 'white') {
    return 'border-border-strong bg-surface text-ink-primary shadow-2xs hover:bg-surface-subtle hover:border-ink-subtle active:bg-border/60';
  }

  if (color === 'light') {
    return 'border-border bg-surface-subtle text-ink-primary hover:bg-border/70 active:bg-border';
  }

  if (color === 'dark') {
    if (outlined) {
      return 'border-ink-primary bg-transparent text-ink-primary hover:bg-ink-primary hover:text-white';
    }
    return 'border-ink-primary bg-ink-primary text-white hover:bg-ink-secondary active:bg-ink-primary';
  }

  if (color === 'danger') {
    if (outlined) {
      return 'border-semantic-danger-border bg-semantic-danger-soft text-semantic-danger-ink hover:bg-semantic-danger-border/60 hover:border-semantic-danger/50';
    }
    if (light) {
      return 'border-semantic-danger-border bg-semantic-danger-soft text-semantic-danger-ink hover:bg-semantic-danger-border/60';
    }
    return 'border-semantic-danger bg-semantic-danger text-white shadow-2xs hover:bg-semantic-danger-hover hover:border-semantic-danger-hover';
  }

  if (color === 'warning') {
    if (outlined) {
      return 'border-semantic-warning-border bg-surface text-semantic-warning-ink hover:bg-semantic-warning-soft hover:border-semantic-warning';
    }
    if (light) {
      return 'border-semantic-warning-border bg-semantic-warning-soft text-semantic-warning-ink hover:bg-semantic-warning-border/40';
    }
    return 'border-semantic-warning bg-semantic-warning text-white shadow-2xs hover:bg-semantic-warning-hover hover:border-semantic-warning-hover';
  }

  if (color === 'info') {
    if (outlined) {
      return 'border-semantic-info-border bg-surface text-semantic-info-ink hover:bg-semantic-info-soft hover:border-semantic-info';
    }
    if (light) {
      return 'border-semantic-info-border bg-semantic-info-soft text-semantic-info-ink hover:bg-semantic-info-border/40';
    }
    return 'border-semantic-info bg-semantic-info text-white shadow-2xs hover:bg-semantic-info-hover hover:border-semantic-info-hover';
  }

  if (color === 'success') {
    if (outlined) {
      return 'border-semantic-success-border bg-surface text-semantic-success-ink hover:bg-semantic-success-soft hover:border-semantic-success';
    }
    if (light) {
      return 'border-semantic-success-border bg-semantic-success-soft text-semantic-success-ink hover:bg-semantic-success-border/40';
    }
    return 'border-semantic-success bg-semantic-success text-white shadow-2xs hover:bg-semantic-success-hover hover:border-semantic-success-hover';
  }

  // Default: Primary (Corporate Deep Navy)
  if (outlined) {
    return 'border-brand-primary bg-surface text-brand-primary hover:bg-brand-soft active:bg-brand-border/40';
  }
  if (light) {
    return 'border-brand-border/80 bg-brand-soft text-brand-action hover:bg-brand-border/50';
  }
  return 'border-brand-primary bg-brand-primary text-white shadow-xs shadow-brand-primary/20 hover:bg-brand-hover hover:border-brand-hover hover:-translate-y-px active:translate-y-0 active:bg-brand-active';
});

const buttonClasses = computed(() => [
  'inline-flex items-center justify-center border font-semibold whitespace-nowrap select-none cursor-pointer transition-all duration-150',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring/40 focus-visible:ring-offset-1',
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
  props.rounded ? 'rounded-full' : 'rounded-lg',
  props.fullwidth ? 'w-full' : '',
  sizeClasses.value,
  variantClasses.value,
]);

const { hasPermission } = usePermission();

const canAccess = computed(() => hasPermission(props.permission));
</script>
