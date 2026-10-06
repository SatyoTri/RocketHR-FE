<template>
  <div class="module-card">
    <div class="module-body">
      <div class="module-icon">
        <i :class="icon"></i>
      </div>
      <div class="module-info">
        <h3 class="module-name">{{ title }}</h3>
        <p class="module-desc">{{ description }}</p>
      </div>
    </div>

    <button class="btn-open-module" @click="$emit('open')">Open</button>
  </div>
</template>

<script setup lang="ts">
import { Component } from 'vue';

defineProps<{
  title: string;
  description: string;
  icon: Component;
}>();

defineEmits<{
  (e: 'open'): void;
}>();
</script>

<style scoped>
.module-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 1.25rem 1rem 0.85rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 140px;
}

.module-body {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.module-icon {
  font-size: 1.25rem;
  color: #334155;
  margin-top: 2px;
}

.module-info {
  display: flex;
  flex-direction: column;
}

.module-name {
  font-size: 0.9rem;
  font-weight: 700;
  color: #0f172a;
}

.module-desc {
  font-size: 0.68rem;
  color: #64748b;
  margin-top: 2px;
}

.btn-open-module {
  width: 100%;
  background: #52525b;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 0.45rem 0;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
  margin-top: 1rem;
}

.btn-open-module:hover {
  background: #3f3f46;
}
</style>
