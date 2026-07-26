<template>
  <section>
    <div class="tabs is-boxed mb-5">
      <ul>
        <li
          v-for="tab in tabs"
          :key="tab.id"
          :class="{ 'is-active': activeTab === tab.id }"
          @click="handleClick(tab)"
        >
          <a>{{ tab.label }}</a>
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
