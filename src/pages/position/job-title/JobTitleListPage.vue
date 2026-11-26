<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Job Title List</h5>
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
          <SearchInput
            v-model="searchKeyword"
            placeholder="Search Job Title..."
            @search="triggerTableSearch"
          />
        </div>

        <div class="level-item filter-button-wrapper">
          <Button
            size="small"
            :icon-left-component="Filter"
            @click="isFilterOpen = true"
          >
            Filter
          </Button>
          <JobTitleFilter
            :open="isFilterOpen"
            :filters="jobTitleFilters"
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
            permission="position.job-title.create"
            @click="goCreate"
          >
            Add Job Title
          </Button>
        </div>
      </div>
    </div>

    <JobTitleTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :job-title-group-id="jobTitleGroupId"
      :filters="jobTitleFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { Filter, Refresh } from '@iconoir/vue';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import JobTitleTable from '@/components/position/job-title/JobTitleTable.vue';
import JobTitleFilter, {
  type JobTitleFilterValues,
} from '@/components/position/job-title/JobTitleFilter.vue';
import { useRelativeUpdatedLabel } from '@/composables/useRelativeUpdatedLabel';

defineProps<{
  jobTitleGroupId?: string;
}>();

const router = useRouter();
const goCreate = () => router.push({ name: 'job-title-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);

const emptyJobTitleFilters = (): JobTitleFilterValues => ({
  name: [],
  jobTitleGroupName: [],
  jobFamilyName: [],
  isActive: false,
  startDateFrom: null,
  startDateTo: null,
  endDateFrom: null,
  endDateTo: null,
});

const jobTitleFilters = ref<JobTitleFilterValues>(emptyJobTitleFilters());

const tableComponentRef = ref<InstanceType<typeof JobTitleTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = jobTitleFilters.value;
  const activeFilters = [
    ...(filters.name?.length ? ['Job Title Name'] : []),
    ...(filters.jobTitleGroupName?.length ? ['Job Title Group'] : []),
    ...(filters.jobFamilyName?.length ? ['Job Family'] : []),
    ...(filters.isActive ? ['Active Status'] : []),
    ...(filters.startDateFrom || filters.startDateTo ? ['Start Date'] : []),
    ...(filters.endDateFrom || filters.endDateTo ? ['End Date'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Job Titles';
});

const { updatedLabel, handleTableRefreshed, start, stop } =
  useRelativeUpdatedLabel();

const applyFilters = (filters: JobTitleFilterValues) => {
  jobTitleFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  jobTitleFilters.value = emptyJobTitleFilters();
};

onMounted(start);
onBeforeUnmount(stop);
</script>

<style scoped>
.filter-button-wrapper {
  position: relative;
}
</style>
