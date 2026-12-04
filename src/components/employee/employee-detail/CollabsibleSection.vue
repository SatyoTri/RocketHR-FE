<template>
  <div class="collapsible-card mb-5">
    <div
      class="card-header-custom clickable-header p-4 is-flex is-justify-content-space-between is-align-items-center"
      @click="isOpen = !isOpen"
    >
      <div>
        <h3 class="title is-5 mb-1 header-title">{{ title }}</h3>
        <p v-if="description" class="subtitle is-7 has-text-grey mb-0">
          {{ description }}
        </p>
      </div>

      <div class="header-actions">
        <div @click.stop>
          <slot name="header-actions"></slot>
        </div>
        <i
          class="fas fa-chevron-up arrow-icon"
          :class="{ 'is-closed': !isOpen }"
        ></i>
      </div>
    </div>

    <div v-show="isOpen" class="card-content-custom p-4">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  title: string;
  description?: string;
  defaultOpen?: boolean;
}>();

const isOpen = ref(props.defaultOpen ?? true);
</script>

<style scoped>
.collapsible-card {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.clickable-header {
  cursor: pointer;
  user-select: none;
}

.header-title {
  color: #1f2937;
  font-weight: 700;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.arrow-icon {
  font-size: 0.9rem;
  color: #4b5563;
  transition: transform 0.3s ease;
}

.arrow-icon.is-closed {
  transform: rotate(180deg);
}

.card-content-custom {
  border-top: 1px solid #f3f4f6;
}
</style>
