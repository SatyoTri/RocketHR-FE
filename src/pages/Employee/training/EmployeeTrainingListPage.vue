<template>
  <section>
    <ListPageToolbar
      v-model:search-keyword="searchKeyword"
      v-model:is-filter-open="isFilterOpen"
      :filter-summary="filterSummary"
      :last-refreshed-at="lastRefreshedAt"
      create-label="Add Training"
      create-permission="employee.training.create"
      delete-permission="employee.training.delete"
      @search="triggerTableSearch"
      @refresh="triggerTableSearch"
      @create="goCreate"
      @delete="triggerBulkDelete"
    >
      <template #filter-popover>
        <TrainingFilter
          :open="isFilterOpen"
          :filters="trainingFilters"
          :employee-id="String(route.params.id)"
          @close="isFilterOpen = false"
          @apply="applyFilters"
          @clear="clearFilters"
        />
      </template>
    </ListPageToolbar>

    <TrainingTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="trainingFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { TrainingFilterValues } from '@/components/employee/training/TrainingFilter.vue';
import TrainingTable from '@/components/employee/training/TrainingTable.vue';
import TrainingFilter from '@/components/employee/training/TrainingFilter.vue';
import ListPageToolbar from '@/components/~global/ListPageToolbar.vue';

const router = useRouter();
const route = useRoute();
const goCreate = () => router.push({ name: 'employee-training-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);

const emptyTrainingFilters = (): TrainingFilterValues => ({
  trainingCode: [],
  trainingCourse: [],
  trainingInstitution: [],
  employeeName: [],
  employmentName: [],
});

const trainingFilters = ref<TrainingFilterValues>(emptyTrainingFilters());

const tableComponentRef = ref<InstanceType<typeof TrainingTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = trainingFilters.value;
  const activeFilters = [
    ...(filters.trainingCode?.length ? ['Training Code'] : []),
    ...(filters.trainingCourse?.length ? ['Course'] : []),
    ...(filters.trainingInstitution?.length ? ['Institution'] : []),
    ...(filters.employeeName?.length ? ['Employee Name'] : []),
    ...(filters.employmentName?.length ? ['Employee No'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Trainings';
});

const triggerBulkDelete = () => {
  tableComponentRef.value?.handleBulkDelete();
};

const applyFilters = (filters: TrainingFilterValues) => {
  trainingFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  trainingFilters.value = emptyTrainingFilters();
};

const handleTableRefreshed = (timestamp: number) => {
  lastRefreshedAt.value = timestamp;
};
</script>
