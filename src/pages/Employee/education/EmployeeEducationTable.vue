<template>
  <section>
    <div class="level mb-4">
      <div class="level-left">
        <div class="level-item">
          <span class="is-size-7 has-text-grey">
            {{ filterSummary }} &bull;
            <RelativeTimeFormat :timestamp="lastRefreshedAt" />
          </span>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item">
          <SearchInput v-model="searchKeyword" @search="triggerTableSearch" />
        </div>

        <div class="level-item filter-button-wrapper">
          <Button
            size="small"
            :icon-left-component="Filter"
            @click="isFilterOpen = true"
          >
            Filter
          </Button>
          <EducationFilter
            :open="isFilterOpen"
            :filters="educationFilters"
            :employee-id="String(route.params.id)"
            @close="isFilterOpen = false"
            @apply="applyFilters"
            @clear="clearFilters"
          />
        </div>

        <div class="level-item">
          <Button
            size="small"
            :icon-left-component="Refresh"
            @click="triggerTableSearch"
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            @click="goCreate"
            permission="employee.education.create"
          >
            Add
          </Button>
        </div>
        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            @click="triggerBulkDelete"
            permission="employee.education.delete"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>

    <EducationTable
      ref="tablecomponentRef"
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
import SearchInput from '@/components/~global/SearchInput.vue';
import EducationFilter, {
  EducationFilterValues,
} from '@/components/employee/education/EducationFilter.vue';
import Button from '@/components/~global/Button.vue';
import { Filter, Refresh } from '@iconoir/vue';
import RelativeTimeFormat from '@/components/~global/RelativeTimeFormat.vue';

const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
const currentTime = ref(Date.now());

const emptyEducationFilters = (): EducationFilterValues => ({
  educationCode: [],
  fullName: [],
  employmentName: [],
  faculty: [],
  major: [],
});

const educationFilters = ref<EducationFilterValues>(emptyEducationFilters());

const router = useRouter();
const route = useRoute();

const tablecomponentRef = ref<InstanceType<typeof EducationTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tablecomponentRef.value?.refreshTable();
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
  currentTime.value = Date.now();
};

const goCreate = () => {
  router.push({
    name: 'education-employee-create',
    params: {
      id: route.params.id,
    },
  });
};

const searchKeyword = ref('');

const triggerBulkDelete = () => {
  tablecomponentRef.value?.handleBulkDelete();
};
</script>
