<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Work Experience List</h5>
    </div>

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
          <WorkExperienceFilter
            :open="isFilterOpen"
            :filters="workExperienceFilters"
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
            permission="employee.work-experience.create"
            @click="goCreate"
          >
            Add Work Experience
          </Button>
        </div>
        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            @click="triggerBulkDelete"
            permission="employee.work-experience.delete"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>

    <WorkExperienceTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="workExperienceFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import type { WorkExperienceFilterValues } from '@/components/employee/workexperience/WorkExperienceFilter.vue';
import WorkExperienceTable from '@/components/employee/workexperience/WorkExperienceTable.vue';
import WorkExperienceFilter from '@/components/employee/workexperience/WorkExperienceFilter.vue';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import RelativeTimeFormat from '@/components/~global/RelativeTimeFormat.vue';
import { Filter, Refresh } from '@iconoir/vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'work-experience-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
const currentTime = ref(Date.now());

let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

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
  currentTime.value = Date.now();
};

onMounted(() => {
  relativeTimeTimer = setInterval(() => {
    currentTime.value = Date.now();
  }, 1000);
});

onBeforeUnmount(() => {
  if (relativeTimeTimer) clearInterval(relativeTimeTimer);
});
</script>

<style scoped>
.filter-button-wrapper {
  position: relative;
}
</style>
