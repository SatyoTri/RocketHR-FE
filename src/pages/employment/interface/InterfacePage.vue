<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Interface</h5>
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
            placeholder="Search Interface..."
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
          <InterfaceFilter
            :open="isFilterOpen"
            :filters="interfaceFilters"
            :employment-id="employmentId"
            :hide-employee-no="isEmploymentDetail"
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
            permission="employment.interface.create"
            @click="goCreate"
          >
            Add Attendance Result
          </Button>
        </div>

        <Button
          color="secondary"
          size="small"
          permission="employment.interface.delete"
          @click="handleBulkDelete"
        >
          Delete
        </Button>
      </div>
    </div>

    <InterfaceTable
      ref="tableComponentRef"
      v-model:selected="selectedRows"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
      :filters="interfaceFilters"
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
import InterfaceTable from '@/components/employment/interface/InterfaceTable.vue';
import InterfaceFilter, {
  type InterfaceFilterValues,
} from '@/components/employment/interface/InterfaceFilter.vue';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { InterfaceDTO } from '@/components/employment/interface/interface';

const router = useRouter();
const route = useRoute();

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
const currentTime = ref(Date.now());

let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

const employmentId = computed(() => route.params.id as string | undefined);
const isEmploymentDetail = computed(
  () => route.name === 'employment-interface'
);

const emptyInterfaceFilters = (): InterfaceFilterValues => ({
  name: [],
  employeeNo: [],
  payrollPeriodId: [],
  packageHeaderId: [],
  totalWorkMonth: null,
  totalNoWorkAttendBefore: null,
  totalOvertimeIndex: null,
});

const interfaceFilters = ref<InterfaceFilterValues>(emptyInterfaceFilters());

const { notify } = useNotify();
const { confirm } = useConfirmDialog();
const loading = ref(false);
const selectedRows = ref<InterfaceDTO[]>([]);

const goCreate = () =>
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-interface-create'
      : 'interface-create',
    ...(isEmploymentDetail.value ? { params: { id: employmentId.value } } : {}),
  });

const tableComponentRef = ref<InstanceType<typeof InterfaceTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = interfaceFilters.value;
  const activeFilters = [
    ...(filters.name?.length ? ['Name'] : []),
    ...(!isEmploymentDetail.value && filters.employeeNo?.length
      ? ['Employee No']
      : []),
    ...(filters.payrollPeriodId?.length ? ['Payroll Name'] : []),
    ...(filters.packageHeaderId?.length ? ['Package Header'] : []),
    ...(filters.totalWorkMonth !== null ? ['Total Work Month'] : []),
    ...(filters.totalNoWorkAttendBefore !== null
      ? ['Total No Work Attend Before']
      : []),
    ...(filters.totalOvertimeIndex !== null ? ['Total Overtime Index'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Interfaces';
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

const applyFilters = (filters: InterfaceFilterValues) => {
  interfaceFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  interfaceFilters.value = emptyInterfaceFilters();
};

const handleTableRefreshed = (timestamp: number) => {
  lastRefreshedAt.value = timestamp;
  currentTime.value = Date.now();
};

const handleBulkDelete = async () => {
  if (selectedRows.value.length === 0) {
    notify({
      type: 'warning',
      message: 'Please select at least one interface record to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete Interface Records',
    message: `Are you sure you want to delete ${selectedRows.value.length} selected interface records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    loading.value = true;
    const idsToDelete = selectedRows.value.map((row) => row.id);

    await api.delete('/api/hcadmin/interfaces/bulk-deletes', {
      data: { ids: idsToDelete },
    });

    notify({
      type: 'success',
      message: `${selectedRows.value.length} interface records deleted successfully.`,
    });

    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message:
        error.response?.data?.message ||
        error.message ||
        'Failed to delete interface records.',
    });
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
