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
          <span v-if="tab.iconComponent" class="custom-tab-icon">
            <component :is="tab.iconComponent" :width="18" :height="18" />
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
  border-bottom: 1px solid var(--color-grey-200);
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
  gap: 0.5rem;
  color: var(--color-grey-400);
  font-weight: var(--font-weight-medium);
  font-size: var(--font-size-b2);
  text-decoration: none;
  transition: color 0.2s ease;
}

.custom-tab-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.custom-tab-item:hover .custom-tab-link {
  color: var(--color-grey-600);
}

/* Style State Aktif */
.custom-tab-item.is-active .custom-tab-link {
  color: var(--color-primary-800);
  font-weight: var(--font-weight-bold);
}

.custom-tab-item.is-active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--color-grey-600);
  border-radius: 2px 2px 0 0;
}
</style>
