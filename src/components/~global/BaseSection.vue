<template>
  <div>
    <h2
      class="mb-5 border-b border-border pb-2.5 text-base font-semibold text-ink-primary"
    >
      {{ title }}
    </h2>

    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
}>();
</script>
