<template>
  <div
    class="relative flex h-full w-full items-center justify-center"
    :class="wrapperClass"
  >
    <div
      class="relative flex h-full w-full items-end justify-center overflow-hidden rounded-xl"
    >
      <img
        :src="currentSrc"
        :alt="alt"
        class="h-full w-full object-contain object-bottom"
        :class="imgClass"
        @error="handleError"
      />

      <button
        type="button"
        class="absolute bottom-3 left-3 z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-ink-primary/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-all hover:bg-ink-primary/85 active:scale-95"
        @click="$emit('edit-click')"
      >
        <svg
          class="h-3.5 w-3.5"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        <span>Edit Image</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import defaultAvatar from '@/assets/default-profpic.png';

const props = withDefaults(
  defineProps<{
    src?: string | null;
    alt?: string;
    wrapperClass?: string;
    imgClass?: string;
  }>(),
  {
    src: null,
    alt: 'Profile Photo',
    wrapperClass: '',
    imgClass: '',
  }
);

defineEmits(['edit-click']);

const currentSrc = ref(props.src || defaultAvatar);

watch(
  () => props.src,
  (newSrc) => {
    currentSrc.value = newSrc || defaultAvatar;
  }
);

const handleError = () => {
  if (currentSrc.value !== defaultAvatar) {
    currentSrc.value = defaultAvatar;
  }
};
</script>
