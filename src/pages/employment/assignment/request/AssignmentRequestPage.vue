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
            :employment-id="employmentId"
            :hide-employee-filters="isEmploymentDetail"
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
        <Button
          color="secondary"
          size="small"
          permission="employment.assignment-request.delete"
          @click="handleBulkDelete"
        >
          Delete
        </Button>
      </div>
    </div>

    <AssignmentRequestTable
      ref="tableComponentRef"
      v-model:selected="selectedRows"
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
import AssignmentRequestFilter, {
  type AssignmentRequestFilterValues,
} from '@/components/employment/assignment/request/AssignmentRequestFilter.vue';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { AssignmentRequest } from '@/components/employment/assignment/request/assignmet-request';

const router = useRouter();
const route = useRoute();

const employmentId = computed(() => route.params.id as string | undefined);
const isEmploymentDetail = computed(
  () => route.name === 'employment-assignment-request'
);

const goCreate = () =>
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-assignment-request-create'
      : 'assignment-request-create',
    ...(isEmploymentDetail.value ? { params: { id: employmentId.value } } : {}),
  });

const { notify } = useNotify();
const { confirm } = useConfirmDialog();
const loading = ref(false);
const selectedRows = ref<AssignmentRequest[]>([]);

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
const currentTime = ref(Date.now());

let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

const emptyAssignmentRequestFilters = (): AssignmentRequestFilterValues => ({
  requestNo: [],
  employeeNo: [],
  employeeName: [],
  letterNumber: '',
  actionRequest: [],
  requestDateFrom: null,
  requestDateTo: null,
  startDateFrom: null,
  startDateTo: null,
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

const handleBulkDelete = async () => {
  if (selectedRows.value.length === 0) {
    notify({
      type: 'warning',
      message:
        'Please select at least one assignment request record to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete Assignment Request Records',
    message: `Are you sure you want to delete ${selectedRows.value.length} selected assignment request records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    loading.value = true;
    const idsToDelete = selectedRows.value.map((row) => row.id);

    await api.delete('/api/hcadmin/assignment-requests/bulk-deletes', {
      data: { ids: idsToDelete },
    });

    notify({
      type: 'success',
      message: `${selectedRows.value.length} assignment request records deleted successfully.`,
    });

    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to delete assignment request records';
    notify({
      type: 'error',
      message,
    });
  } finally {
    loading.value = false;
  }
};

const filterSummary = computed(() => {
  const filters = assignmentRequestFilters.value;
  const activeFilters = [
    ...(filters.requestNo?.length ? ['Request No'] : []),
    ...(!isEmploymentDetail.value && filters.employeeNo?.length
      ? ['Employee No']
      : []),
    ...(!isEmploymentDetail.value && filters.employeeName?.length
      ? ['Employee Name']
      : []),
    ...(filters.letterNumber?.trim() ? ['Letter No'] : []),
    ...(filters.actionRequest?.length ? ['Transaction Type'] : []),
    ...(filters.requestDateFrom || filters.requestDateTo
      ? ['Request Date']
      : []),
    ...(filters.startDateFrom || filters.startDateTo ? ['Start Date'] : []),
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
