<template>
  <section>
    <div class="tabs is-boxed mb-5" ref="tabsContainerRef">
      <ul>
        <li
          v-for="tab in tabs"
          :key="tab.id"
          :class="{ 'is-active': activeTab === tab.id }"
          @click="handleClick(tab)"
        >
          <a>
            <span v-if="tab.icon" class="icon is-small">
              <i :class="tab.icon"></i>
            </span>
            <span>{{ tab.label }}</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
export interface TabItem {
  id: string;
  label: string;
  route?: string;
  icon?: string;
  badge?: string | number;
}

const props = defineProps<{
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
