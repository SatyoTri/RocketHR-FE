<template>
  <div
    class="flex min-h-[320px] w-full flex-col items-center justify-center px-6 py-12 text-center"
  >
    <figure class="mb-5 w-72 max-w-full">
      <img :src="imageUrl" alt="Unable to Connect" class="mx-auto h-auto w-full" />
    </figure>
    <p class="mb-1.5 text-base font-semibold text-ink-primary">
      {{ title }}
    </p>
    <p class="max-w-md text-sm leading-relaxed text-ink-muted">
      {{ description }}
    </p>
    <slot name="action" />
  </div>
</template>

<script setup lang="ts">
import errorImage from '@/assets/errorstate.svg';

defineProps({
  title: {
    type: String,
    default: 'Unable to Connect',
  },
  description: {
    type: String,
    default:
      "We couldn't establish a connection. Please check your internet connection and try again.",
  },
  imageUrl: {
    type: String,
    default: errorImage,
  },
  showRetry: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['retry']);
</script>
