<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">MPP List</h1>
          <span class="is-size-7 has-text-grey">
            {{ filterSummary }} &bull; {{ updatedLabel }}
          </span>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search MPP..."
          />
        </div>

        <div class="level-item mr-2">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-file-import"
            @click="goImport"
            permission="position.mpp.view"
          >
            Import MPP
          </Button>
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="position.mpp.create"
          >
            Add MPP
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
            permission="position.mpp.delete"
            @click="handleBulkDelete"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>

    <MppTable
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
import MppTable from '@/components/position/mpp/MppTable.vue';
import ColumnFilter, {
  type ColumnFilterField,
  type ColumnFilterValues,
} from '@/components/position/ColumnFilter.vue';
import { MppType, type MPP } from '@/components/position/mpp/mpp';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useRelativeUpdatedLabel } from '@/composables/useRelativeUpdatedLabel';

const router = useRouter();
const goCreate = () => router.push({ name: 'mpp-create' });
const goImport = () => router.push({ name: 'mpp-import' });
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const selectedRows = ref<MPP[]>([]);
const bulkDeleting = ref(false);
const filterFields: ColumnFilterField[] = [
  { key: 'name', label: 'MPP Name', url: '/api/hcadmin/mpps' },
  {
    key: 'type',
    label: 'Type',
    options: Object.values(MppType).map((value) => ({ label: value, value })),
    optionLabelKey: 'label',
    optionValueKey: 'value',
  },
  {
    key: 'companyOfficeId',
    label: 'Company Office',
    url: '/api/hcadmin/work-locations',
    optionLabelKey: 'name',
    optionValueKey: 'id',
  },
  {
    key: 'positionGroupId',
    label: 'Position Group',
    url: '/api/hcadmin/position-groups',
    optionLabelKey: 'name',
    optionValueKey: 'id',
  },
];
const emptyFilters = (): ColumnFilterValues =>
  Object.fromEntries(filterFields.map(({ key }) => [key, []]));
const filters = ref<ColumnFilterValues>(emptyFilters());

const tableComponentRef = ref<InstanceType<typeof MppTable> | null>(null);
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
    : 'Filtered by All MPPs';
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
    notify({ type: 'warning', message: 'Please select at least one MPP record to delete.' });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete MPPs',
    message: `Are you sure you want to delete ${ids.length} selected MPP records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });
  if (!isConfirmed) return;

  try {
    bulkDeleting.value = true;
    await api.delete('/api/hcadmin/mpps/bulk-deletes', { data: { ids } });
    notify({ type: 'success', message: `${ids.length} MPP records deleted successfully.` });
    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error) {
    notify({
      type: 'error',
      message: error instanceof Error ? error.message : 'Failed to delete MPPs',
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
