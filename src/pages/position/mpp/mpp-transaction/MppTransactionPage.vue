<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div class="level-item">
          <div>
            <h1 class="title is-4 mb-1">MPP Transaction List</h1>
            <span class="is-size-7 has-text-grey">
              {{ filterSummary }} &bull; {{ updatedLabel }}
            </span>
          </div>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search MPP Transaction..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="position.mpp-transaction.create"
          >
            Add MPP Transaction
          </Button>
        </div>
        <div class="level-item filter-button-wrapper">
          <Button
            size="small"
            :icon-left-component="Filter"
            @click="isFilterOpen = true"
          >
            Filter
          </Button>
          <ColumnFilter
            :open="isFilterOpen"
            :filters="filters"
            :fields="filterFields"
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
            :loading="bulkDeleting"
            permission="position.mpp-transaction.delete"
            @click="handleBulkDelete"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>

    <MppTransactionTable
      ref="tableComponentRef"
      v-model:selected="selectedRows"
      :search-keyword="searchKeyword"
      :filters="filters"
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
import MppTransactionTable from '@/components/position/mpp/mpp-transaction/MppTransactionTable.vue';
import ColumnFilter, {
  type ColumnFilterField,
  type ColumnFilterValues,
} from '@/components/position/ColumnFilter.vue';
import {
  type MppTransaction,
} from '@/components/position/mpp/mpp-transaction/mpp-transaction';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useRelativeUpdatedLabel } from '@/composables/useRelativeUpdatedLabel';

const router = useRouter();
const goCreate = () => router.push({ name: 'mpp-transaction-create' });
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const selectedRows = ref<MppTransaction[]>([]);
const bulkDeleting = ref(false);
const filterFields: ColumnFilterField[] = [
  {
    key: 'name',
    label: 'Request No',
    url: '/api/hcadmin/mpp-transactions',
  },
  {
    key: 'requestNo',
    label: 'Reference No',
    url: '/api/hcadmin/mpp-transactions',
  },
  {
    key: 'mppIdDest',
    label: 'MPP Group Name Destination',
    url: '/api/hcadmin/mpps',
    optionLabelKey: 'name',
    optionValueKey: 'id',
  },
  {
    key: 'mppIdSource',
    label: 'MPP Group Name Origin',
    url: '/api/hcadmin/mpps',
    optionLabelKey: 'name',
    optionValueKey: 'id',
  },
  {
    key: 'companyOfficeDestinationId',
    label: 'Company Office Destination',
    url: '/api/hcadmin/work-locations',
    optionLabelKey: 'name',
    optionValueKey: 'id',
  },
  {
    key: 'companyOfficeOriginId',
    label: 'Company Office Origin',
    url: '/api/hcadmin/work-locations',
    optionLabelKey: 'name',
    optionValueKey: 'id',
  },
  {
    key: 'requestDate',
    label: 'Request Date',
    url: '/api/hcadmin/mpp-transactions',
    sortBy: 'requestDate',
    optionLabel: (option) => String(option.requestDate ?? ''),
  },
  {
    key: 'mppSwitch',
    label: 'MPP Switching',
    url: '/api/hcadmin/mpp-transactions',
  },
  {
    key: 'mppFinal',
    label: 'MPP Total',
    url: '/api/hcadmin/mpp-transactions',
  },
];
const emptyFilters = (): ColumnFilterValues =>
  Object.fromEntries(filterFields.map(({ key }) => [key, []]));
const filters = ref<ColumnFilterValues>(emptyFilters());

const tableComponentRef = ref<InstanceType<typeof MppTransactionTable> | null>(
  null
);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const activeFilters = filterFields
    .filter(({ key }) => filters.value[key]?.length)
    .map(({ label }) => label);
  if (appliedSearchKeyword.value) activeFilters.push('Search');
  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All MPP Transactions';
});

const { updatedLabel, handleTableRefreshed, start, stop } =
  useRelativeUpdatedLabel();

const applyFilters = (newFilters: ColumnFilterValues) => {
  filters.value = newFilters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  filters.value = emptyFilters();
};

const handleBulkDelete = async () => {
  const ids = selectedRows.value
    .map((row) => row.id)
    .filter((id): id is string => typeof id === 'string' && id.length > 0);
  if (!ids.length) {
    notify({
      type: 'warning',
      message: 'Please select at least one MPP Transaction record to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete MPP Transactions',
    message: `Are you sure you want to delete ${ids.length} selected MPP Transaction records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });
  if (!isConfirmed) return;

  try {
    bulkDeleting.value = true;
    await api.delete('/api/hcadmin/mpp-transactions/bulk-deletes', {
      data: { ids },
    });
    notify({
      type: 'success',
      message: `${ids.length} MPP Transaction records deleted successfully.`,
    });
    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Failed to delete MPP Transactions',
    });
    console.error(error);
  } finally {
    bulkDeleting.value = false;
  }
};

onMounted(start);
onBeforeUnmount(stop);
</script>

<style scoped>
.filter-button-wrapper {
  position: relative;
}
</style>
