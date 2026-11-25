<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Employment List</h5>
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
            placeholder="Search Employment..."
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
          <EmploymentFilter
            :open="isFilterOpen"
            :filters="employmentFilters"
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
            permission="employment.employment.create"
            @click="goCreate"
          >
            Add
          </Button>
        </div>
        <Button
          color="secondary"
          size="small"
          @click="handleBulkDelete"
          permission="employment.employment.delete"
        >
          Delete
        </Button>
      </div>
    </div>

    <EmploymentTable
      ref="tableComponentRef"
      v-model:selected="selectedRows"
      :search-keyword="searchKeyword"
      :filters="employmentFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import type { EmploymentFilterValues } from '@/components/employment/EmploymentFilter.vue';
import EmploymentTable from '@/components/employment/EmploymentTable.vue';
import EmploymentFilter from '@/components/employment/EmploymentFilter.vue';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import { Filter, Refresh } from '@iconoir/vue';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import { Employment } from '@/components/employment/employment';
import { api } from '@/boot/axios';

const router = useRouter();
const goCreate = () => router.push({ name: 'employment-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
const currentTime = ref(Date.now());

let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

const emptyEmploymentFilters = (): EmploymentFilterValues => ({
  employmentNo: [],
  employeeName: [],
  employeeStatus: '',
  isActive: false,
  effectiveDateFrom: null,
  effectiveDateTo: null,
  terminationDateFrom: null,
  terminationDateTo: null,
  contractEndDateFrom: null,
  contractEndDateTo: null,
});

const employmentFilters = ref<EmploymentFilterValues>(emptyEmploymentFilters());

const tableComponentRef = ref<InstanceType<typeof EmploymentTable> | null>(
  null
);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = employmentFilters.value;
  const activeFilters = [
    ...(filters.employmentNo?.length ? ['Employment No'] : []),
    ...(filters.employeeName?.length ? ['Employee Name'] : []),
    ...(filters.employeeStatus?.trim() ? ['Employee Status'] : []),
    ...(filters.isActive !== null && filters.isActive !== undefined
      ? ['Active Status']
      : []),
    ...(filters.effectiveDateFrom || filters.effectiveDateTo
      ? ['Effective Date']
      : []),
    ...(filters.terminationDateFrom || filters.terminationDateTo
      ? ['Termination Date']
      : []),
    ...(filters.contractEndDateFrom || filters.contractEndDateTo
      ? ['Contract End Date']
      : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Employments';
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

const applyFilters = (filters: EmploymentFilterValues) => {
  employmentFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  employmentFilters.value = emptyEmploymentFilters();
};

const handleTableRefreshed = (timestamp: number) => {
  lastRefreshedAt.value = timestamp;
  currentTime.value = Date.now();
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();
const loading = ref(false);

const selectedRows = ref<Employment[]>([]);

const handleBulkDelete = async () => {
  if (selectedRows.value.length === 0) {
    notify({
      type: 'warning',
      message: 'Please select at least one employment record to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete Employment Records',
    message: `Are you sure you want to delete ${selectedRows.value.length} selected employment records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    loading.value = true;
    const idsToDelete = selectedRows.value.map((row) => row.id);

    await api.delete('/api/hcadmin/employments/bulk-deletes', {
      data: { ids: idsToDelete },
    });

    notify({
      type: 'success',
      message: `${selectedRows.value.length} employment records deleted successfully.`,
    });

    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message:
        error.response?.data?.message ||
        error.message ||
        'Failed to delete employment records.',
    });
    console.error(error);
  } finally {
    loading.value = false;
  }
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
