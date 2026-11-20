<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Assignment Request List</h5>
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
            placeholder="Search Assignment Request..."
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
          <AssignmentRequestFilter
            :open="isFilterOpen"
            :filters="assignmentRequestFilters"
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
            icon-left="fas fa-plus"
            permission="employment.assignment-request.create"
            @click="goCreate"
          >
            Add Assignment Request
          </Button>
        </div>
      </div>
    </div>

    <AssignmentRequestTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
      :filters="assignmentRequestFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import { Filter, Refresh } from '@iconoir/vue';
import AssignmentRequestTable from '@/components/employment/assignment/request/AssignmentRequestTable.vue';
import { AssignmentRequestFilterValues } from '@/components/employment/assignment/request/AssignmentRequestFilter.vue';

const router = useRouter();
const route = useRoute();
const goCreate = () => router.push({ name: 'assignment-request-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
const currentTime = ref(Date.now());

let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

const employmentId = computed(() => route.params.id as string | undefined);

const emptyAssignmentRequestFilters = (): AssignmentRequestFilterValues => ({
  requestNo: [],
  employmentIds: [],
  employeeName: [],
  actionRequest: '',
  status: '',
  type: '',
});

const assignmentRequestFilters = ref<AssignmentRequestFilterValues>(
  emptyAssignmentRequestFilters()
);

const tableComponentRef = ref<InstanceType<
  typeof AssignmentRequestTable
> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = assignmentRequestFilters.value;
  const activeFilters = [
    ...(filters.requestNo?.length ? ['Request No'] : []),
    ...(filters.employmentIds?.length ? ['Employee No'] : []),
    ...(filters.employeeName?.length ? ['Employee Name'] : []),
    ...(filters.actionRequest?.trim() ? ['Transaction Type'] : []),
    ...(filters.type?.trim() ? ['Record Type'] : []),
    ...(filters.status?.trim() ? ['Status'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Assignment Requests';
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

const applyFilters = (filters: AssignmentRequestFilterValues) => {
  assignmentRequestFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  assignmentRequestFilters.value = emptyAssignmentRequestFilters();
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
