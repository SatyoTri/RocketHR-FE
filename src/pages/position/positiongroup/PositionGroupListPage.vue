<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Position Group List</h5>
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
            placeholder="Search Position Group..."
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
            permission="position.position-group.create"
            @click="goCreate"
          >
            Add Position Group
          </Button>
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            :loading="bulkDeleting"
            permission="position.position-group.delete"
            @click="handleBulkDelete"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>

    <PositionGroupTable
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
import PositionGroupTable from '@/components/position/position-group/PositionGroupTable.vue';
import ColumnFilter, {
  type ColumnFilterField,
  type ColumnFilterValues,
} from '@/components/position/ColumnFilter.vue';
import { useRelativeUpdatedLabel } from '@/composables/useRelativeUpdatedLabel';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { PositionGroup } from '@/components/position/position-group/position-group';

const router = useRouter();
const goCreate = () => router.push({ name: 'position-group-create' });
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const searchKeyword = ref('');
const selectedRows = ref<PositionGroup[]>([]);
const bulkDeleting = ref(false);
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const filterFields: ColumnFilterField[] = [
  {
    key: 'name',
    label: 'Position Group Name',
    url: '/api/hcadmin/position-groups',
  },
  {
    key: 'code',
    label: 'Position Group Code',
    url: '/api/hcadmin/position-groups',
  },
];
const emptyFilters = (): ColumnFilterValues =>
  Object.fromEntries(filterFields.map(({ key }) => [key, []]));
const filters = ref<ColumnFilterValues>(emptyFilters());
const tableComponentRef = ref<InstanceType<typeof PositionGroupTable> | null>(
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
    : 'Filtered by All Position Groups';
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
      message: 'Please select at least one Position Group record to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete Position Groups',
    message: `Are you sure you want to delete ${ids.length} selected Position Group records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });
  if (!isConfirmed) return;

  try {
    bulkDeleting.value = true;
    await api.delete('/api/hcadmin/position-groups/bulk-deletes', {
      data: { ids },
    });
    notify({
      type: 'success',
      message: `${ids.length} Position Group records deleted successfully.`,
    });
    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error: unknown) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Failed to delete Position Groups.',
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
