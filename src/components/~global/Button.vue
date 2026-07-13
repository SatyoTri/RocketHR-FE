<template>
  <button
    class="button"
    :class="[
      `is-${color}`,
      {
        'is-small': size === 'small',
        'is-medium': size === 'medium',
        'is-large': size === 'large',
        'is-light': light,
        'is-outlined': outlined,
        'is-rounded': rounded,
        'is-loading': loading,
        'is-fullwidth': fullwidth,
      },
    ]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="iconLeft" class="icon">
      <i :class="iconLeft"></i>
    </span>

    <span v-if="$slots.default">
      <slot />
    </span>

    <span v-if="iconRight" class="icon">
      <i :class="iconRight"></i>
    </span>
  </button>
</template>

<script setup lang="ts">
defineProps({
  color: {
    type: String,
    default: 'link',
  },

  size: {
    type: String,
    default: '',
  },

  type: {
    type: String,
    default: 'button',
  },

  iconLeft: {
    type: String,
    default: '',
  },

  iconRight: {
    type: String,
    default: '',
  },

  loading: Boolean,
  disabled: Boolean,
  outlined: Boolean,
  light: Boolean,
  rounded: Boolean,
  fullwidth: Boolean,
});

defineEmits(['click']);
</script>