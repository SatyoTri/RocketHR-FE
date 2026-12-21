<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Organization List</h5>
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
            placeholder="Search Organization..."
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
            :icon-left-component="Network"
            @click="goToStructure"
          >
            Structure Diagram
          </Button>
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            @click="goCreate"
            permission="position.organization.create"
          >
            Add Organization
          </Button>
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            :loading="bulkDeleting"
            permission="position.organization.delete"
            @click="handleBulkDelete"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>

    <OrganizationTable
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
import { Filter, Network, Refresh } from '@iconoir/vue';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import OrganizationTable from '@/components/position/organization/OrganizationTable.vue';
import ColumnFilter, {
  type ColumnFilterField,
  type ColumnFilterValues,
} from '@/components/position/ColumnFilter.vue';
import { useRelativeUpdatedLabel } from '@/composables/useRelativeUpdatedLabel';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { Organization } from '@/components/position/organization/organization';
import { formatOrganizationLabel } from '@/utils/dropdownLabelFormatter';

const apiUrl = '/api/hcadmin/organizations';

const formatDateOption = (option: Record<string, unknown>, key: string) => {
  const value = option[key];
  const date =
    typeof value === 'number' ||
    (typeof value === 'string' && /^\d+$/.test(value))
      ? new Date(Number(value))
      : new Date(String(value ?? ''));
  return Number.isNaN(date.getTime())
    ? String(value ?? '')
    : date.toLocaleDateString();
};

const filterFields: ColumnFilterField[] = [
  {
    key: 'name',
    label: 'Organization Name',
    url: apiUrl,
    optionLabel: formatOrganizationLabel,
    sortBy: 'name',
  },
  { key: 'organizationCode', label: 'Organization ID', url: apiUrl },
  {
    key: 'organizationParentName',
    label: 'Organization Parent Name',
    url: apiUrl,
    sortBy: 'name',
  },
  {
    key: 'startDate',
    label: 'Start Date',
    url: apiUrl,
    optionLabel: (option) => formatDateOption(option, 'startDate'),
  },
  {
    key: 'endDate',
    label: 'End Date',
    url: apiUrl,
    optionLabel: (option) => formatDateOption(option, 'endDate'),
  },
  {
    key: 'organizationGroupName',
    label: 'Organization Group',
    url: apiUrl,
    sortBy: 'name',
  },
  { key: 'workUnit', label: 'Work Unit', url: apiUrl },
  {
    key: 'costCenterName',
    label: 'Cost Center Name',
    url: apiUrl,
    sortBy: 'name',
  },
  { key: 'organizationLevel', label: 'Organization Level', url: apiUrl },
  {
    key: 'organizationLevelCode',
    label: 'Organization Level Code',
    url: apiUrl,
  },
  { key: 'organizationOrder', label: 'Organization Order', url: apiUrl },
  { key: 'companyName', label: 'Company Name', url: apiUrl, sortBy: 'name' },
];

const emptyFilters = (): ColumnFilterValues =>
  Object.fromEntries(filterFields.map(({ key }) => [key, []]));

const router = useRouter();
const goCreate = () => router.push({ name: 'organization-create' });
const goToStructure = () => router.push({ name: 'organization-structure' });
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const searchKeyword = ref('');
const selectedRows = ref<Organization[]>([]);
const bulkDeleting = ref(false);
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const filters = ref<ColumnFilterValues>(emptyFilters());
const tableComponentRef = ref<InstanceType<typeof OrganizationTable> | null>(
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
    : 'Filtered by All Organizations';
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

  if (ids.length === 0) {
    notify({
      type: 'warning',
      message: 'Please select at least one Organization record to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete Organizations',
    message: `Are you sure you want to delete ${ids.length} selected Organization records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    bulkDeleting.value = true;
    await api.delete('/api/hcadmin/organizations/bulk-deletes', {
      data: { ids },
    });

    notify({
      type: 'success',
      message: `${ids.length} Organization records deleted successfully.`,
    });

    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Organization records.',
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
