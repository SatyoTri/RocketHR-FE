<template>
  <div class="box">
    <h2 class="title is-5 has-text-link border-bottom pb-2 mb-5">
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

<style scoped>
.border-bottom {
  border-bottom: 2px solid #f1f5f9;
}
</style>
