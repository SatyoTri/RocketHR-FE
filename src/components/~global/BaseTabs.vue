<template>
  <div class="custom-tabs-container mb-4">
    <ul class="custom-tabs-list">
      <li
        v-for="tab in tabs"
        :key="tab.id"
        class="custom-tab-item"
        :class="{ 'is-active': activeTab === tab.id }"
        @click="handleClick(tab)"
      >
        <a class="custom-tab-link">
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

<style scoped>
.custom-tabs-container {
  width: 100%;
}

.custom-tabs-list {
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  border-bottom: 1px solid #e5e7eb;
  gap: 1.5rem;
}

.custom-tab-item {
  position: relative;
  cursor: pointer;
  padding-bottom: 0.75rem;
}

.custom-tab-link {
  display: inline-flex;
  align-items: center;
  color: #9ca3af;
  font-weight: 500;
  font-size: 0.875rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

.custom-tab-item:hover .custom-tab-link {
  color: #4b5563;
}

/* Style State Aktif */
.custom-tab-item.is-active .custom-tab-link {
  color: #111827;
  font-weight: 700;
}

.custom-tab-item.is-active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background-color: #374151;
  border-radius: 2px 2px 0 0;
}
</style>
