<template>
  <section>
    <ListPageToolbar
      v-model:search-keyword="searchKeyword"
      v-model:is-filter-open="isFilterOpen"
      :filter-summary="filterSummary"
      :last-refreshed-at="lastRefreshedAt"
      create-label="Add Work Experience"
      create-permission="employee.work-experience.create"
      delete-permission="employee.work-experience.delete"
      @search="triggerTableSearch"
      @refresh="triggerTableSearch"
      @create="goCreate"
      @delete="triggerBulkDelete"
    >
      <template #filter-popover>
        <WorkExperienceFilter
          :open="isFilterOpen"
          :filters="workExperienceFilters"
          :employee-id="String(route.params.id)"
          @close="isFilterOpen = false"
          @apply="applyFilters"
          @clear="clearFilters"
        />
      </template>
    </ListPageToolbar>

    <WorkExperienceTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="workExperienceFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { WorkExperienceFilterValues } from '@/components/employee/workexperience/WorkExperienceFilter.vue';
import WorkExperienceTable from '@/components/employee/workexperience/WorkExperienceTable.vue';
import WorkExperienceFilter from '@/components/employee/workexperience/WorkExperienceFilter.vue';
import ListPageToolbar from '@/components/~global/ListPageToolbar.vue';

const router = useRouter();
const route = useRoute();
const goCreate = () => router.push({ name: 'employee-work-experience-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);

const emptyWorkExperienceFilters = (): WorkExperienceFilterValues => ({
  workExperienceCode: [],
  companyName: [],
  jobTittle: [],
  employeeName: [],
  employmentName: [],
  startYear: [],
  endYear: [],
});

const workExperienceFilters = ref<WorkExperienceFilterValues>(
  emptyWorkExperienceFilters()
);

const tableComponentRef = ref<InstanceType<typeof WorkExperienceTable> | null>(
  null
);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = workExperienceFilters.value;
  const activeFilters = [
    ...(filters.workExperienceCode?.length ? ['Work Experience No'] : []),
    ...(filters.companyName?.length ? ['Company Name'] : []),
    ...(filters.jobTittle?.length ? ['Job Title'] : []),
    ...(filters.employeeName?.length ? ['Employee Name'] : []),
    ...(filters.employmentName?.length ? ['Employee No'] : []),
    ...(filters.startYear?.length ? ['Start Year'] : []),
    ...(filters.endYear?.length ? ['End Year'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Work Experiences';
});

const applyFilters = (filters: WorkExperienceFilterValues) => {
  workExperienceFilters.value = filters;
  isFilterOpen.value = false;
};

const triggerBulkDelete = () => {
  tableComponentRef.value?.handleBulkDelete();
};

const clearFilters = () => {
  workExperienceFilters.value = emptyWorkExperienceFilters();
};

const handleTableRefreshed = (timestamp: number) => {
  lastRefreshedAt.value = timestamp;
};
</script>
