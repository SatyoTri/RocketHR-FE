<template>
  <button
    v-bind="$attrs"
    :type="type"
    class="button"
    :class="buttonClasses"
    :disabled="disabled || loading"
    v-if="canAccess"
  >
    <span v-if="iconLeft && !loading" class="icon">
      <i :class="iconLeft"></i>
    </span>

    <span v-if="$slots.default">
      <slot />
    </span>

    <span v-if="iconRight && !loading" class="icon">
      <i :class="iconRight"></i>
    </span>
  </button>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user/user-store';
import { computed } from 'vue';

defineOptions({
  inheritAttrs: false,
});

type ButtonColor =
  | 'primary'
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
  loading?: boolean;
  disabled?: boolean;
  outlined?: boolean;
  light?: boolean;
  rounded?: boolean;
  fullwidth?: boolean;
  permission?: string;
}

const props = withDefaults(defineProps<Props>(), {
  color: 'link',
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

const permission = useUserStore();

const canAccess = computed(() => {
  if (!props.permission) return true;

  return permission.hasPermission(props.permission);
});
</script>
