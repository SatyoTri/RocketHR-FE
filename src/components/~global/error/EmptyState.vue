<template>
  <div
    class="flex min-h-[320px] w-full flex-col items-center justify-center px-6 py-12 text-center"
  >
    <figure class="mb-5 w-64 max-w-full">
      <img :src="imageUrl" alt="No Data Available" class="mx-auto h-auto w-full" />
    </figure>
    <p class="mb-1.5 text-base font-semibold text-ink-primary">
      {{ title }}
    </p>
    <p class="max-w-md text-sm text-ink-muted">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
import defaultPicture from '@/assets/emptystate.svg';

defineProps({
  title: {
    type: String,
    default: 'No Data Available',
  },
  description: {
    type: String,
    default: 'No data is available to display at the moment.',
  },
  imageUrl: {
    type: String,
    default: defaultPicture,
  },
});
</script>
