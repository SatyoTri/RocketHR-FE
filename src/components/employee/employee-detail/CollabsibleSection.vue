<template>
  <div class="collapsible-section mb-5">
    <p
      class="title is-6 has-text-link border-bottom pb-2 mb-4 is-flex is-align-items-center clickable-header"
      @click="isOpen = !isOpen"
    >
      <span>{{ title }}</span>

      <i
        class="fas fa-chevron-down arrow-icon"
        :class="{ 'is-closed': !isOpen }"
      ></i>
    </p>

    <div v-show="isOpen" class="collapsible-content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  title: string;
  defaultOpen?: boolean;
}>();

const isOpen = ref(props.defaultOpen ?? true);
</script>

<style scoped>
.border-bottom {
  border-bottom: 1px solid #e5e7eb;
}

.clickable-header {
  cursor: pointer;
  user-select: none;
}

.arrow-icon {
  font-size: 0.85rem;
  transition: transform 0.3s ease;
  margin-left: 5px;
}

.arrow-icon.is-closed {
  transform: rotate(-90deg);
}
</style>
