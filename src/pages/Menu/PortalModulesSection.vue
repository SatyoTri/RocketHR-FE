<template>
  <section class="space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="font-display text-lg font-bold text-brand-primary">
        All Modules
      </h2>
      <button
        type="button"
        class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-brand-action transition-colors hover:bg-brand-soft"
        @click="$emit('see-all')"
      >
        <span>See All</span>
        <i class="fas fa-arrow-right text-[11px]"></i>
      </button>
    </div>

    <div
      class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
    >
      <PortalModuleCard
        v-for="module in modules"
        :key="module.key"
        :title="module.title"
        :description="module.description"
        :icon="module.icon"
        @open="$emit('open-module', module.basePath)"
      />
    </div>
  </section>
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
