<template>
  <section>
    <ListPageToolbar
      v-model:search-keyword="searchKeyword"
      v-model:is-filter-open="isFilterOpen"
      :filter-summary="filterSummary"
      :last-refreshed-at="lastRefreshedAt"
      create-label="Add Family"
      create-permission="employee.family.create"
      delete-permission="employee.family.delete"
      @search="triggerTableSearch"
      @refresh="triggerTableSearch"
      @create="goCreate"
      @delete="triggerBulkDelete"
    >
      <template #filter-popover>
        <FamilyFilter
          :open="isFilterOpen"
          :filters="familyFilters"
          :employee-id="String(route.params.id)"
          @close="isFilterOpen = false"
          @apply="applyFilters"
          @clear="clearFilters"
        />
      </template>
    </ListPageToolbar>

    <FamilyTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="familyFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { FamilyFilterValues } from '@/components/employee/family/FamilyFilter.vue';
import FamilyTable from '@/components/employee/family/FamilyTable.vue';
import FamilyFilter from '@/components/employee/family/FamilyFilter.vue';
import ListPageToolbar from '@/components/~global/ListPageToolbar.vue';

const router = useRouter();
const route = useRoute();
const goCreate = () => router.push({ name: 'employee-family-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);

const emptyFamilyFilters = (): FamilyFilterValues => ({
  name: [],
  employeeName: [],
  employmentName: [],
  relationship: [],
});

const familyFilters = ref<FamilyFilterValues>(emptyFamilyFilters());

const tableComponentRef = ref<InstanceType<typeof FamilyTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = familyFilters.value;
  const activeFilters = [
    ...(filters.name?.length ? ['Family Name'] : []),
    ...(filters.employeeName?.length ? ['Employee Name'] : []),
    ...(filters.employmentName?.length ? ['Employee No'] : []),
    ...(filters.relationship?.length ? ['Relationship'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Family Records';
});

const triggerBulkDelete = () => {
  tableComponentRef.value?.handleBulkDelete();
};

const applyFilters = (filters: FamilyFilterValues) => {
  familyFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  familyFilters.value = emptyFamilyFilters();
};

const handleTableRefreshed = (timestamp: number) => {
  lastRefreshedAt.value = timestamp;
};
</script>
