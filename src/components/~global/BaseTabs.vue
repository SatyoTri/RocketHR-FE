<template>
  <div class="mb-5 w-full overflow-x-auto">
    <ul class="flex items-center gap-6 border-b border-border">
      <li
        v-for="tab in tabs"
        :key="tab.id"
        class="relative shrink-0 cursor-pointer pb-3"
        @click="handleClick(tab)"
      >
        <a
          class="inline-flex items-center gap-2 text-sm transition-colors duration-150"
          :class="
            activeTab === tab.id
              ? 'font-semibold text-brand-primary'
              : 'font-medium text-ink-muted hover:text-ink-primary'
          "
        >
          <span
            v-if="tab.iconComponent"
            class="inline-flex items-center justify-center"
          >
            <component :is="tab.iconComponent" :width="17" :height="17" />
          </span>
          <span>{{ tab.label }}</span>
        </a>

        <span
          v-if="activeTab === tab.id"
          class="absolute right-0 -bottom-px left-0 h-0.5 rounded-t-full bg-brand-primary"
        ></span>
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
