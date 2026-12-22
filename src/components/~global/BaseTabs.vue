<template>
  <div class="mb-5 w-full overflow-x-auto">
    <ul class="flex items-center gap-1.5 border-b border-border pb-2">
      <li
        v-for="tab in tabs"
        :key="tab.id"
        class="shrink-0 cursor-pointer"
        @click="handleClick(tab)"
      >
        <a
          class="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs transition-all duration-150"
          :class="
            activeTab === tab.id
              ? 'bg-brand-soft font-semibold text-brand-primary ring-1 ring-brand-border'
              : 'font-medium text-ink-muted hover:bg-surface-subtle hover:text-ink-primary'
          "
        >
          <span
            v-if="tab.iconComponent"
            class="inline-flex items-center justify-center"
          >
            <component :is="tab.iconComponent" :width="16" :height="16" />
          </span>
          <span>{{ tab.label }}</span>
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { TabItem } from '@/config/detail-tabs/types';

defineProps<{
  tabs: TabItem[];
  defaultTab?: string;
  activeTab?: string;
}>();

const emit = defineEmits<{
  change: [tab: TabItem];
}>();

const handleClick = (tab: TabItem) => {
  emit('change', tab);
};
</script>
