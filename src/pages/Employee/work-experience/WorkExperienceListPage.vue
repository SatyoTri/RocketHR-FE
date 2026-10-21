<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Work Experience List</h5>
    </div>

    <div class="level mb-4">
      <div class="level-left">
        <div class="level-item">
          <span class="is-size-7 has-text-grey">
            {{ filterSummary }} &bull; {{ updatedLabel }}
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
            icon-left="fas fa-filter"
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
            icon-left="fas fa-sync-alt"
            @click="triggerTableSearch"
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            permission="employee.work-experience.create"
            @click="goCreate"
          >
            Add Work Experience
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
  companyName: '',
  jobTittle: '',
  employeeName: [],
  startYear: '',
  endYear: '',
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
    ...(filters.companyName?.trim() ? ['Company Name'] : []),
    ...(filters.jobTittle?.trim() ? ['Job Title'] : []),
    ...(filters.employeeName?.length ? ['Employee Name'] : []),
    ...(filters.startYear?.trim() ? ['Start Year'] : []),
    ...(filters.endYear?.trim() ? ['End Year'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Work Experiences';
});

const updatedLabel = computed(() => {
  if (lastRefreshedAt.value === null) return 'Not updated yet';

  const seconds = Math.max(
    0,
    Math.floor((currentTime.value - lastRefreshedAt.value) / 1000)
  );

  if (seconds < 5) return 'Updated just now';
  if (seconds < 60) return `Updated ${seconds} seconds ago`;

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60)
    return `Updated ${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24)
    return `Updated ${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;

  const days = Math.floor(hours / 24);
  return `Updated ${days} ${days === 1 ? 'day' : 'days'} ago`;
});

const applyFilters = (filters: WorkExperienceFilterValues) => {
  workExperienceFilters.value = filters;
  isFilterOpen.value = false;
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
