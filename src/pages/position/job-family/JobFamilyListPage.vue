<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Job Family List</h5>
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
            placeholder="Search Job Family..."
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
          <JobFamilyFilter
            :open="isFilterOpen"
            :filters="jobFamilyFilters"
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
            permission="position.job-family.create"
            @click="goCreate"
          >
            Add Job Family
          </Button>
        </div>
      </div>
    </div>

    <JobFamilyTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="jobFamilyFilters"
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
import JobFamilyTable from '@/components/position/job-family/JobFamilyTable.vue';
import JobFamilyFilter, {
  type JobFamilyFilterValues,
} from '@/components/position/job-family/JobFamilyFilter.vue';
import { useRelativeUpdatedLabel } from '@/composables/useRelativeUpdatedLabel';

const router = useRouter();
const goCreate = () => router.push({ name: 'job-family-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);

const emptyJobFamilyFilters = (): JobFamilyFilterValues => ({
  name: [],
});

const jobFamilyFilters = ref<JobFamilyFilterValues>(emptyJobFamilyFilters());

const tableComponentRef = ref<InstanceType<typeof JobFamilyTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = jobFamilyFilters.value;
  const activeFilters = [
    ...(filters.name?.length ? ['Name'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Job Families';
});

const { updatedLabel, handleTableRefreshed, start, stop } =
  useRelativeUpdatedLabel();

const applyFilters = (filters: JobFamilyFilterValues) => {
  jobFamilyFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  jobFamilyFilters.value = emptyJobFamilyFilters();
};

onMounted(start);
onBeforeUnmount(stop);
</script>

<style scoped>
.filter-button-wrapper {
  position: relative;
}
</style>
