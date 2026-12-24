<template>
  <div class="mb-5 w-full overflow-x-auto">
    <ul class="flex items-center gap-6 border-b border-border">
      <li
        v-for="tab in tabs"
        :key="tab.id"
        class="shrink-0 cursor-pointer"
        @click="handleClick(tab)"
      >
        <a
          class="inline-flex items-center gap-2 border-b-2 px-1 pb-2.5 pt-1 text-xs transition-all duration-150 -mb-px"
          :class="
            activeTab === tab.id
              ? 'border-brand-action font-bold text-brand-action'
              : 'border-transparent font-medium text-ink-muted hover:border-border-strong hover:text-ink-primary'
          "
        >
          <span
            v-if="tab.iconComponent"
            class="inline-flex items-center justify-center"
          >
            <component :is="tab.iconComponent" :width="15" :height="15" />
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
