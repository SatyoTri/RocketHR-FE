<template>
  <div>
    <div class="mb-5 flex items-center gap-2.5 border-b border-border pb-3">
      <span class="h-4 w-1 rounded-full bg-brand-primary"></span>
      <h2 class="font-display text-base font-bold text-ink-primary">
        {{ title }}
      </h2>
    </div>

    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
}>();
</script>
