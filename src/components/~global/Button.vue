<template>
  <button
    v-bind="$attrs"
    :type="type"
    class="button custom-btn"
    :class="buttonClasses"
    :disabled="disabled || loading"
    v-if="canAccess"
  >
    <span v-if="(iconLeft || iconLeftComponent) && !loading" class="icon">
      <component
        v-if="iconLeftComponent"
        :is="iconLeftComponent"
        :width="18"
        :height="18"
      />
      <i v-else :class="iconLeft"></i>
    </span>

    <span v-if="$slots.default">
      <slot />
    </span>

    <span v-if="(iconRight || iconRightComponent) && !loading" class="icon">
      <component
        v-if="iconRightComponent"
        :is="iconRightComponent"
        :width="18"
        :height="18"
      />
      <i v-else :class="iconRight"></i>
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

const buttonClasses = computed(() => [
  `is-${props.color}`,
  {
    'is-small': props.size === 'small',
    'is-medium': props.size === 'medium',
    'is-large': props.size === 'large',
    'is-light': props.light,
    'is-outlined': props.outlined,
    'is-rounded': props.rounded,
    'is-loading': props.loading,
    'is-fullwidth': props.fullwidth,
  },
]);

const { hasPermission } = usePermission();

const canAccess = computed(() => hasPermission(props.permission));
</script>

<style scoped lang="scss">
.button.custom-btn {
  border-radius: var(--radius-control);
  transition: all 0.2s ease-in-out;

  &.is-small {
    font-size: var(--font-size-b2);
    padding: 0.375rem 0.75rem;
    height: 2.25rem;
  }

  &.is-primary {
    background-color: var(--color-primary-500);
    border-color: var(--color-interactive-primary);
    color: var(--color-white-500);

    &:hover,
    &.is-hovered {
      background-color: var(--color-interactive-primary-hover);
      border-color: var(--color-interactive-primary-hover);
    }

    &:active,
    &.is-active {
      background-color: var(--color-interactive-primary-pressed);
      border-color: var(--color-interactive-primary-pressed);
    }

    &[disabled],
    &:disabled,
    &.is-disabled {
      background-color: var(--color-interactive-primary-disabled);
      border-color: var(--color-interactive-primary-disabled);
      color: var(--color-text-inverse);
      opacity: 1;
      cursor: not-allowed;
    }
  }

  /* ================= SECONDARY BUTTON ================= */
  &.is-secondary {
    background-color: transparent;
    border-color: var(--color-text-primary);
    color: var(--color-text-primary);

    &:hover,
    &.is-hovered {
      background-color: var(--color-interactive-secondary-hover);
      border-color: var(--color-interactive-secondary-hover);
    }

    &:active,
    &.is-active {
      background-color: var(--color-interactive-secondary-pressed);
      border-color: var(--color-interactive-secondary-pressed);
    }

    &[disabled],
    &:disabled,
    &.is-disabled {
      background-color: var(--color-bg-disabled);
      color: var(--color-text-disabled);
      border-color: var(--color-border-disabled);
      cursor: not-allowed;
    }
  }

  /* ================= LINK BUTTON ================= */
  &.is-link {
    background-color: transparent;
    border-color: transparent;
    color: var(--color-interactive-link);
    padding-left: 0.5rem;
    padding-right: 0.5rem;

    &:hover,
    &.is-hovered {
      background-color: transparent;
      color: var(--color-interactive-link-hover);
      text-decoration: underline;
    }

    &:active,
    &.is-active {
      color: var(--color-interactive-primary-pressed);
    }

    &[disabled],
    &:disabled,
    &.is-disabled {
      color: var(--color-text-disabled);
      text-decoration: none;
      cursor: not-allowed;
    }
  }
}
</style>
