<template>
  <section>
    <ListPageToolbar
      v-model:search-keyword="searchKeyword"
      v-model:is-filter-open="isFilterOpen"
      :filter-summary="filterSummary"
      :last-refreshed-at="lastRefreshedAt"
      create-label="Add"
      create-permission="employee.education.create"
      delete-permission="employee.education.delete"
      @search="triggerTableSearch"
      @refresh="triggerTableSearch"
      @create="goCreate"
      @delete="triggerBulkDelete"
    >
      <template #filter-popover>
        <EducationFilter
          :open="isFilterOpen"
          :filters="educationFilters"
          :employee-id="String(route.params.id)"
          @close="isFilterOpen = false"
          @apply="applyFilters"
          @clear="clearFilters"
        />
      </template>
    </ListPageToolbar>

    <EducationTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="educationFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import EducationTable from '@/components/employee/education/EducationTable.vue';
import EducationFilter, {
  type EducationFilterValues,
} from '@/components/employee/education/EducationFilter.vue';
import ListPageToolbar from '@/components/~global/ListPageToolbar.vue';

const router = useRouter();
const route = useRoute();

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);

const emptyEducationFilters = (): EducationFilterValues => ({
  educationCode: [],
  fullName: [],
  employmentName: [],
  faculty: [],
  major: [],
});

const educationFilters = ref<EducationFilterValues>(emptyEducationFilters());

const tableComponentRef = ref<InstanceType<typeof EducationTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = educationFilters.value;
  const activeFilters = [
    ...(filters.educationCode?.length ? ['Education Code'] : []),
    ...(filters.fullName?.length ? ['Employee Name'] : []),
    ...(filters.employmentName?.length ? ['Employee No'] : []),
    ...(filters.faculty?.length ? ['Faculty'] : []),
    ...(filters.major?.length ? ['Major'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Education Records';
});

const applyFilters = (filters: EducationFilterValues) => {
  educationFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  educationFilters.value = emptyEducationFilters();
};

const handleTableRefreshed = (timestamp: number) => {
  lastRefreshedAt.value = timestamp;
};

const goCreate = () => {
  router.push({
    name: 'education-employee-create',
    params: {
      id: route.params.id,
    },
  });
};

const triggerBulkDelete = () => {
  tableComponentRef.value?.handleBulkDelete();
};
</script>
