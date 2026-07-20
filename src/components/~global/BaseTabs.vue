<template>
  <section>
    <div class="tabs is-boxed mb-5">
      <ul>
        <li
          v-for="tab in tabs"
          :key="tab.id"
          :class="{ 'is-active': activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          <a>{{ tab.label }}</a>
        </li>
      </ul>
    </div>

    <div class="tab-content">
      <slot :name="activeTab"></slot>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

export interface TabItem {
  id: string;
  label: string;
}

const props = defineProps<{
  tabs: TabItem[];
  defaultTab?: string;
}>();

const activeTab = ref(
  props.defaultTab || (props.tabs.length ? props.tabs[0].id : '')
);

watch(
  () => props.tabs,
  (newTabs) => {
    const isCurrentTabValid = newTabs.some((tab) => tab.id === activeTab.value);
    if (!isCurrentTabValid && newTabs.length > 0) {
      activeTab.value = newTabs[0].id;
    }
  },
  { deep: true }
);
</script>
