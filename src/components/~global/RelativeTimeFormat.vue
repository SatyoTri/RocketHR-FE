<template>
  <span>{{ relativeText }}</span>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

const props = withDefaults(
  defineProps<{
    timestamp: number | string | Date | null;
    prefix?: string; // Opsional: misal "Updated " atau "Last synced "
    fallback?: string; // Teks default jika timestamp null
  }>(),
  {
    prefix: 'Updated ',
    fallback: 'Not updated yet',
  }
);

const currentTime = ref(Date.now());
let timer: ReturnType<typeof setInterval> | undefined;

const relativeText = computed(() => {
  if (!props.timestamp) return props.fallback;

  const targetTime = new Date(props.timestamp).getTime();
  if (isNaN(targetTime)) return props.fallback;

  const seconds = Math.max(
    0,
    Math.floor((currentTime.value - targetTime) / 1000)
  );

  let timeString = '';
  if (seconds < 5) {
    return `${props.prefix}just now`.trim();
  } else if (seconds < 60) {
    timeString = `${seconds} seconds ago`;
  } else {
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
      timeString = `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
    } else {
      const hours = Math.floor(minutes / 60);
      if (hours < 24) {
        timeString = `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
      } else {
        const days = Math.floor(hours / 24);
        timeString = `${days} ${days === 1 ? 'day' : 'days'} ago`;
      }
    }
  }

  return `${props.prefix}${timeString}`.trim();
});

onMounted(() => {
  timer = setInterval(() => {
    currentTime.value = Date.now();
  }, 1000);
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
});
</script>
