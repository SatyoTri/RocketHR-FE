<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Assignment List</h5>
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
            placeholder="Search Assignment..."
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
          <AssignmentFilter
            :open="isFilterOpen"
            :filters="assignmentFilters"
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
            permission="employment.assignment.create"
            @click="goCreate"
          >
            Add Assignment
          </Button>
        </div>
        <Button
          color="secondary"
          size="small"
          @click="handleBulkDelete"
          permission="employment.assignment.delete"
        >
          Delete
        </Button>
      </div>
    </div>

    <AssignmentTable
      ref="tableComponentRef"
      v-model:selected="selectedRows"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
      :filters="assignmentFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { AssignmentFilterValues } from '@/components/employment/assignment/AssignmentFilter.vue';
import AssignmentTable from '@/components/employment/assignment/AssignmentTable.vue';
import AssignmentFilter from '@/components/employment/assignment/AssignmentFilter.vue';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import { Filter, Refresh } from '@iconoir/vue';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { Assignment } from '@/components/employment/assignment/assignment';

const router = useRouter();
const route = useRoute();
const goCreate = () => router.push({ name: 'assignment-create' });

const { notify } = useNotify();
const { confirm } = useConfirmDialog();
const loading = ref(false);
const selectedRows = ref<Assignment[]>([]);

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
const currentTime = ref(Date.now());

let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

const employmentId = computed(() => route.params.id as string | undefined);

const emptyAssignmentFilters = (): AssignmentFilterValues => ({
  assignmentNo: [],
  actionType: [],
  employmentNo: [],
  letterNumber: '',
  startDateFrom: null,
  startDateTo: null,
  endDateFrom: null,
  endDateTo: null,
});

const assignmentFilters = ref<AssignmentFilterValues>(emptyAssignmentFilters());

const tableComponentRef = ref<InstanceType<typeof AssignmentTable> | null>(
  null
);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const handleBulkDelete = async () => {
  if (selectedRows.value.length === 0) {
    notify({
      type: 'warning',
      message: 'Please select at least one assignment record to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete Assignment Records',
    message: `Are you sure you want to delete ${selectedRows.value.length} selected assignment records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    loading.value = true;
    const idsToDelete = selectedRows.value.map((row) => row.id);

    await api.delete('/api/hcadmin/assignments/bulk-deletes', {
      data: { ids: idsToDelete },
    });

    notify({
      type: 'success',
      message: `${selectedRows.value.length} assignment records deleted successfully.`,
    });

    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to delete assignment records';
    notify({
      type: 'error',
      message,
    });
  } finally {
    loading.value = false;
  }
};

const filterSummary = computed(() => {
  const filters = assignmentFilters.value;
  const activeFilters = [
    ...(filters.assignmentNo?.length ? ['Assignment No'] : []),
    ...(filters.actionType?.length ? ['Action Type'] : []),
    ...(filters.employmentNo?.length ? ['Employment No'] : []),
    ...(filters.letterNumber?.trim() ? ['Letter No'] : []),
    ...(filters.startDateFrom || filters.startDateTo ? ['Start Date'] : []),
    ...(filters.endDateFrom || filters.endDateTo ? ['End Date'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Assignments';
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

const applyFilters = (filters: AssignmentFilterValues) => {
  assignmentFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  assignmentFilters.value = emptyAssignmentFilters();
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
