<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Position List</h5>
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
            placeholder="Search Position..."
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
          <PositionFilter
            :open="isFilterOpen"
            :filters="positionFilters"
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
            permission="position.position.create"
            @click="goCreate"
          >
            Add Position
          </Button>
        </div>
      </div>
    </div>

    <PositionTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="positionFilters"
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
import PositionTable from '@/components/position/PositionTable.vue';
import PositionFilter, {
  type PositionFilterValues,
} from '@/components/position/PositionFilter.vue';
import { useRelativeUpdatedLabel } from '@/composables/useRelativeUpdatedLabel';

const router = useRouter();
const goCreate = () => router.push({ name: 'position-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);

const emptyPositionFilters = (): PositionFilterValues => ({
  name: [],
  organizationName: [],
  jobTitleName: [],
  positionLevelName: [],
  isActive: false,
  startDateFrom: null,
  startDateTo: null,
  endDateFrom: null,
  endDateTo: null,
});

const positionFilters = ref<PositionFilterValues>(emptyPositionFilters());

const tableComponentRef = ref<InstanceType<typeof PositionTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = positionFilters.value;
  const activeFilters = [
    ...(filters.name?.length ? ['Position Name'] : []),
    ...(filters.organizationName?.length ? ['Organization'] : []),
    ...(filters.jobTitleName?.length ? ['Job Title'] : []),
    ...(filters.positionLevelName?.length ? ['Position Level'] : []),
    ...(filters.isActive ? ['Active Status'] : []),
    ...(filters.startDateFrom || filters.startDateTo ? ['Start Date'] : []),
    ...(filters.endDateFrom || filters.endDateTo ? ['End Date'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Positions';
});

const { updatedLabel, handleTableRefreshed, start, stop } =
  useRelativeUpdatedLabel();

const applyFilters = (filters: PositionFilterValues) => {
  positionFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  positionFilters.value = emptyPositionFilters();
};

onMounted(start);
onBeforeUnmount(stop);
</script>

<style scoped>
.filter-button-wrapper {
  position: relative;
}
</style>
