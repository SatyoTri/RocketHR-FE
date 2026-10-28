<!-- src/components/~global/FilterPopoverLayout.vue -->
<template>
  <div v-if="open" class="custom-popover-wrapper">
    <div class="modal-background transparent-bg" @click="$emit('close')" />

    <div class="filter-card">
      <div class="filter-header">
        <div class="search-box">
          <i class="fas fa-search search-icon"></i>
          <input
            v-model="filterSearch"
            type="text"
            class="search-input"
            :placeholder="searchPlaceholder"
          />
        </div>
      </div>

      <div class="filter-body">
        <div
          class="filter-group"
          v-for="group in visibleFilterGroups"
          :key="group.key"
        >
          <button
            class="group-header"
            type="button"
            :aria-expanded="expandedGroup === group.key"
            @click="toggleGroup(group.key)"
          >
            <span>{{ group.label }}</span>
            <i
              class="fas"
              :class="
                expandedGroup === group.key
                  ? 'fa-chevron-up'
                  : 'fa-chevron-down'
              "
            />
          </button>

          <div class="group-content" v-show="expandedGroup === group.key">
            <!-- DYNAMIC SLOT: Tempat menyisipkan input/komponen filter dari parent -->
            <slot
              :name="`group-${group.key}`"
              :active="expandedGroup === group.key"
            />
          </div>
        </div>

        <div v-if="visibleFilterGroups.length === 0" class="empty-state">
          Tidak ada filter yang ditemukan.
        </div>
      </div>

      <div class="filter-footer">
        <button class="btn-dark" @click="$emit('apply')">Apply Filter</button>
        <button class="btn-dark mt-2" @click="$emit('clear')">
          Clear Filter
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';

export interface FilterGroup {
  key: string;
  label: string;
}

const props = withDefaults(
  defineProps<{
    open: boolean;
    groups: FilterGroup[];
    searchPlaceholder?: string;
    defaultExpanded?: string;
  }>(),
  {
    searchPlaceholder: 'Search columns...',
    defaultExpanded: '',
  }
);

const emit = defineEmits<{
  close: [];
  apply: [];
  clear: [];
}>();

const filterSearch = ref('');
const expandedGroup = ref<string | null>(props.defaultExpanded || null);

const toggleGroup = (key: string) => {
  expandedGroup.value = expandedGroup.value === key ? null : key;
};

// Filter grup berdasarkan pencarian kolom
const visibleFilterGroups = computed(() => {
  const keyword = filterSearch.value.trim().toLowerCase();
  if (!keyword) return props.groups;
  return props.groups.filter((group) =>
    group.label.toLowerCase().includes(keyword)
  );
});

// Reset pencarian saat popover dibuka kembali
watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      filterSearch.value = '';
      // Opsional: Reset expanded group ke default
      if (props.defaultExpanded) expandedGroup.value = props.defaultExpanded;
    }
  }
);
</script>

<style scoped>
/* PINDAHKAN SEMUA CSS ANDA KE SINI */
.custom-popover-wrapper {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 50;
}
.transparent-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  width: 100vw;
  height: 100vh;
  background-color: transparent !important;
}
.filter-card {
  width: 300px;
  background: white;
  border-radius: var(--radius-container);
  border: 1px solid var(--color-grey-200);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;
}
.filter-header {
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-grey-200);
}
.search-box {
  position: relative;
  display: flex;
  align-items: center;
}
.search-icon {
  position: absolute;
  left: 12px;
  color: var(--color-grey-400);
  font-size: var(--font-size-b2);
}
.search-input {
  width: 100%;
  padding: 8px 12px 8px 32px;
  border: 1px solid var(--color-grey-200);
  border-radius: var(--radius-control);
  outline: none;
  font-size: var(--font-size-b2);
  color: var(--color-grey-600);
}
.search-input:focus {
  border-color: var(--color-grey-400);
}
.filter-body {
  max-height: 400px;
  overflow-y: auto;
}
.filter-group {
  border-bottom: 1px solid var(--color-grey-100);
}
.group-header {
  width: 100%;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  border: 0;
  background: transparent;
  color: var(--color-grey-500);
  font-size: var(--font-size-b2);
  font-weight: var(--font-weight-medium);
  text-align: left;
}
.group-header:hover {
  background-color: var(--color-grey-50);
}
.group-content {
  position: relative;
  padding: 4px 16px 12px 24px;
}
.filter-footer {
  padding: 16px;
  border-top: 1px solid var(--color-grey-200);
}
.btn-dark {
  width: 100%;
  background-color: var(--color-grey-700);
  color: white;
  border: none;
  border-radius: var(--radius-control);
  padding: 8px 16px;
  font-size: var(--font-size-b2);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: background-color 0.2s;
}
.btn-dark:hover {
  background-color: var(--color-grey-700);
}
.mt-2 {
  margin-top: 8px;
}
.empty-state {
  padding: 16px;
  text-align: center;
  color: var(--color-grey-400);
  font-size: var(--font-size-b2);
}

/* CSS Tree Item & Checkbox (Jika diperlukan oleh komponen child) */
:deep(.tree-item) {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0 8px 24px;
  font-size: var(--font-size-b2);
  color: var(--color-grey-500);
}
:deep(.tree-item::before) {
  content: '';
  position: absolute;
  left: 4px;
  top: -12px;
  bottom: 50%;
  width: 12px;
  border-left: 1px solid var(--color-grey-300);
  border-bottom: 1px solid var(--color-grey-300);
  border-bottom-left-radius: 6px;
}
:deep(.tree-item:not(:last-child)::after) {
  content: '';
  position: absolute;
  left: 4px;
  top: 50%;
  bottom: -12px;
  border-left: 1px solid var(--color-grey-300);
}
</style>
