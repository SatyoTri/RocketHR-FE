<template>
  <aside
    class="menu sidebar-module has-background-white-bis"
    :class="{ 'is-closed': !isOpen }"
  >
    <!-- Sidebar Header -->
    <div class="p-3 sidebar-header">
      <RouterLink
        to="/report/report-list"
        class="is-flex is-align-items-center has-text-black back-link transition-all"
        title="Back to Menu"
      >
        <span class="icon is-small">
          <i class="fas fa-arrow-left"></i>
        </span>
        <span
          class="ml-2 nav-item-label is-size-7 has-text-weight-medium has-text-black"
        >
          Back To Report List
        </span>
      </RouterLink>
    </div>

    <!-- Search Input Area -->
    <div v-if="metadata" class="px-3 pt-2 pb-1 search-container">
      <div class="control has-icons-left has-icons-right">
        <input
          v-model="searchQuery"
          class="input is-small search-input"
          type="text"
          placeholder="Search fields..."
        />
        <span class="icon is-small is-left has-text-grey-light">
          <i class="fas fa-search"></i>
        </span>
        <span
          v-if="searchQuery"
          class="icon is-small is-right clear-search-icon"
          @click="searchQuery = ''"
        >
          <i class="fas fa-times-circle"></i>
        </span>
      </div>
    </div>

    <!-- Loading State -->
    <div
      v-if="loading"
      class="p-3 sidebar-loading has-text-centered is-size-7 has-text-grey"
    >
      <i class="fas fa-spinner fa-spin" />
      <span class="ml-2 nav-item-label">Loading metadata...</span>
    </div>

    <!-- Content Area -->
    <div v-else-if="metadata" class="sidebar-content">
      <!-- Empty Search Result -->
      <div
        v-if="
          searchQuery && !filteredColumns.length && !filteredRelations.length
        "
        class="p-4 has-text-centered is-size-7 has-text-grey-light"
      >
        <span class="icon is-small mb-1 display-block">
          <i class="fas fa-search-minus"></i>
        </span>
        <p>No fields match "{{ searchQuery }}"</p>
      </div>

      <!-- Main Entity Group (Collapsible) -->
      <details
        v-if="!searchQuery || filteredColumns.length"
        :open="Boolean(searchQuery) || isMainOpen"
        class="collapsible-group"
      >
        <summary
          class="px-3 py-2 sidebar-section-title group-header"
          @click.prevent="isMainOpen = !isMainOpen"
        >
          <div class="is-flex is-align-items-center has-text-black">
            <span class="icon is-small has-text-grey mr-1 chevron-icon">
              <i class="fas fa-chevron-right" />
            </span>
            <span class="icon is-small has-text-grey">
              <i class="fas fa-table" />
            </span>
            <span
              class="ml-2 nav-item-label is-size-7 has-text-weight-bold text-ellipsis"
            >
              {{ metadata.data.label }}
            </span>
            <span
              v-if="filteredColumns.length"
              class="tag is-rounded is-light is-small ml-auto field-count-tag"
            >
              {{ filteredColumns.length }}
            </span>
          </div>
        </summary>

        <VueDraggable
          v-model="filteredColumns"
          :group="{
            name: 'report-fields',
            pull: 'clone',
            put: false,
          }"
          :sort="false"
          item-key="columnName"
          class="field-list px-2 py-1"
        >
          <div
            v-for="field in filteredColumns"
            :key="field.columnName"
            class="field-item is-flex is-align-items-center p-2 my-1"
          >
            <span class="drag-icon icon is-small has-text-grey-light">
              <i class="fas fa-grip-vertical" />
            </span>

            <span
              class="field-name ml-2 nav-item-label is-size-7 has-text-weight-medium text-ellipsis"
            >
              {{ field.label }}
            </span>

            <span
              class="field-type ml-auto nav-item-label is-size-7 has-text-grey-light"
            >
              {{ field.dataType }}
            </span>
          </div>
        </VueDraggable>
      </details>

      <!-- Relations Section -->
      <template v-if="filteredRelations.length">
        <div class="px-3 pt-3 pb-1 sidebar-section-divider">
          <span
            class="is-size-7 has-text-weight-bold has-text-grey-dark nav-item-label uppercase-label"
          >
            Relations
          </span>
        </div>

        <!-- Relation Groups (Collapsible) -->
        <details
          v-for="relation in filteredRelations"
          :key="relation.columnName"
          :open="Boolean(searchQuery) || isRelationOpen(relation.columnName)"
          class="collapsible-group relation-group mb-1"
        >
          <summary
            class="px-3 py-2 sidebar-section-title relation-title group-header"
            @click.prevent="toggleRelation(relation.columnName)"
          >
            <div class="is-flex is-align-items-center has-text-black">
              <span class="icon is-small has-text-grey mr-1 chevron-icon">
                <i class="fas fa-chevron-right" />
              </span>
              <span class="icon is-small has-text-grey">
                <i class="fas fa-project-diagram" />
              </span>
              <span
                class="ml-2 nav-item-label is-size-7 has-text-weight-bold text-ellipsis"
              >
                {{ relation.label }}
              </span>
              <span
                v-if="relation.referencedTableColumns?.length"
                class="tag is-rounded is-light is-small ml-auto field-count-tag"
              >
                {{ relation.referencedTableColumns.length }}
              </span>
            </div>
          </summary>

          <VueDraggable
            v-if="relation.referencedTableColumns?.length"
            v-model="relation.referencedTableColumns"
            :group="{
              name: 'report-fields',
              pull: 'clone',
              put: false,
            }"
            :sort="false"
            item-key="columnName"
            class="field-list px-2 py-1"
          >
            <div
              v-for="field in relation.referencedTableColumns"
              :key="field.columnName"
              class="field-item is-flex is-align-items-center p-2 my-1"
            >
              <span class="drag-icon icon is-small has-text-grey-light">
                <i class="fas fa-grip-vertical" />
              </span>

              <span
                class="field-name ml-2 nav-item-label is-size-7 has-text-weight-medium text-ellipsis"
              >
                {{ field.label }}
              </span>

              <span
                class="field-type ml-auto nav-item-label is-size-7 has-text-grey-light"
              >
                {{ field.dataType }}
              </span>
            </div>
          </VueDraggable>
          <div
            v-else
            class="px-3 py-2 is-size-7 has-text-grey-light italic nav-item-label"
          >
            No columns available
          </div>
        </details>
      </template>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { VueDraggable } from 'vue-draggable-plus';
import { api } from '@/boot/axios';

import type { EntityMetadataResponse } from './report-builder';

interface Props {
  isOpen?: boolean;
}

withDefaults(defineProps<Props>(), {
  isOpen: true,
});

const route = useRoute();

const metadata = ref<EntityMetadataResponse | null>(null);
const loading = ref(false);
const searchQuery = ref('');

// State manual untuk collapsible saat tidak searching
const isMainOpen = ref(true);
const openRelations = ref<Record<string, boolean>>({});

const isRelationOpen = (key: string) => openRelations.value[key] ?? true;

const toggleRelation = (key: string) => {
  openRelations.value[key] = !isRelationOpen(key);
};

// Computed property untuk filter kolom entitas utama
const filteredColumns = computed(() => {
  if (!metadata.value?.data.columns) return [];
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return metadata.value.data.columns;

  return metadata.value.data.columns.filter(
    (col) =>
      col.label.toLowerCase().includes(q) ||
      col.columnName.toLowerCase().includes(q)
  );
});

// Computed property untuk filter relasi dan kolom di dalamnya
const filteredRelations = computed(() => {
  if (!metadata.value?.data.relations) return [];
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return metadata.value.data.relations;

  return metadata.value.data.relations
    .map((rel) => {
      const relationLabelMatches = rel.label.toLowerCase().includes(q);
      const matchedColumns = (rel.referencedTableColumns || []).filter(
        (col) =>
          col.label.toLowerCase().includes(q) ||
          col.columnName.toLowerCase().includes(q)
      );

      // Jika nama relasi cocok, tampilkan seluruh kolomnya. Jika tidak, tampilkan kolom yang cocok saja.
      return {
        ...rel,
        referencedTableColumns: relationLabelMatches
          ? rel.referencedTableColumns
          : matchedColumns,
      };
    })
    .filter(
      (rel) =>
        rel.label.toLowerCase().includes(q) ||
        (rel.referencedTableColumns && rel.referencedTableColumns.length > 0)
    );
});

const loadMetadata = async () => {
  const entity = route.query.dataSourceId?.toString();

  if (!entity) {
    console.warn('Entity tidak ditemukan');
    return;
  }

  loading.value = true;

  try {
    const response = await api.get<EntityMetadataResponse>(
      `/api/hcadmin/reports/model-metadata/entities/${entity}`
    );

    metadata.value = response;
  } catch (error) {
    console.error('Failed to load entity metadata', error);
  } finally {
    loading.value = false;
  }
};

onMounted(loadMetadata);
</script>

<style scoped>
.sidebar-module {
  width: 260px;
  min-width: 260px;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  border-right: 1px solid rgba(0, 0, 0, 0.05);
  background: #ffffff;
}

.sidebar-header {
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  margin-bottom: 4px;
}

.search-container {
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.search-input {
  border-radius: 6px;
  box-shadow: none;
  border-color: #e8eaed;
}

.search-input:focus {
  border-color: #3273dc;
}

.clear-search-icon {
  cursor: pointer;
  pointer-events: auto;
  color: #b5b5b5;
}

.clear-search-icon:hover {
  color: #7a7a7a;
}

.field-count-tag {
  font-size: 0.65rem;
  height: 1.4em;
  padding-left: 0.5em;
  padding-right: 0.5em;
}

.collapsible-group summary {
  list-style: none;
  cursor: pointer;
  user-select: none;
}

.collapsible-group summary::-webkit-details-marker {
  display: none;
}

.group-header {
  transition: background-color 0.2s ease;
}

.group-header:hover {
  background-color: rgba(0, 0, 0, 0.03);
}

.chevron-icon {
  font-size: 10px;
  transition: transform 0.2s ease;
}

.collapsible-group[open] .chevron-icon {
  transform: rotate(90deg);
}

.sidebar-section-title {
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
  background-color: rgba(0, 0, 0, 0.01);
}

.relation-title {
  background-color: rgba(0, 0, 0, 0.02);
}

.sidebar-section-divider {
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  margin-top: 12px;
  margin-bottom: 4px;
}

.uppercase-label {
  letter-spacing: 0.05em;
  font-size: 0.65rem !important;
}

.back-link:hover {
  opacity: 0.6;
}

.field-item {
  border-radius: 6px;
  cursor: grab;
  background-color: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.04);
  transition: all 0.2s ease;
}

.field-item:hover {
  background-color: rgba(0, 0, 0, 0.02);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.field-item:active {
  cursor: grabbing;
}

.text-ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.italic {
  font-style: italic;
}

.display-block {
  display: block;
}

.is-closed {
  width: 64px;
}

.is-closed .nav-item-label,
.is-closed .search-container,
.is-closed .field-count-tag {
  display: none;
}

.is-closed .is-flex {
  justify-content: center;
}

.is-closed .field-item {
  justify-content: center;
  padding-left: 0;
  padding-right: 0;
}

.is-closed .icon {
  margin: 0 !important;
}

.is-closed .chevron-icon {
  display: none;
}
</style>
