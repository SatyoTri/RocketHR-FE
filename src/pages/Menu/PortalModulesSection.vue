<template>
  <div class="modules-section">
    <div class="modules-header">
      <h2 class="section-title">All Modules</h2>
      <button class="btn-see-all" @click="$emit('see-all')">
        See All <i class="fas fa-arrow-right"></i>
      </button>
    </div>

    <div class="modules-grid">
      <PortalModuleCard
        v-for="module in modules"
        :key="module.key"
        :title="module.title"
        :description="module.description"
        :icon="module.icon"
        @open="$emit('open-module', module.basePath)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import PortalModuleCard from './PortalModuleCard.vue';
import { Component } from 'vue';

export interface ModuleItem {
  key: string;
  title: string;
  description: string;
  icon: Component;
  basePath: string;
}

defineProps<{
  modules: ModuleItem[];
}>();

defineEmits<{
  (e: 'see-all'): void;
  (e: 'open-module', basePath: string): void;
}>();
</script>

<style scoped>
.modules-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.modules-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #0f172a;
}

.btn-see-all {
  background: none;
  border: none;
  font-size: 0.75rem;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.modules-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rem;
}

@media (max-width: 1024px) {
  .modules-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 640px) {
  .modules-grid {
    grid-template-columns: repeat(1, 1fr);
  }
}
</style>
