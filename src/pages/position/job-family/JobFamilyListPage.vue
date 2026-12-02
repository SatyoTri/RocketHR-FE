<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Job Family List</h5>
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
            placeholder="Search Job Family..."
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
          <JobFamilyFilter
            :open="isFilterOpen"
            :filters="jobFamilyFilters"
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
            permission="position.job-family.create"
            @click="goCreate"
          >
            Add Job Family
          </Button>
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            :loading="bulkDeleting"
            permission="position.job-family.delete"
            @click="handleBulkDelete"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>

    <JobFamilyTable
      ref="tableComponentRef"
      v-model:selected="selectedRows"
      :search-keyword="searchKeyword"
      :filters="jobFamilyFilters"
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
import JobFamilyTable from '@/components/position/job-family/JobFamilyTable.vue';
import JobFamilyFilter, {
  type JobFamilyFilterValues,
} from '@/components/position/job-family/JobFamilyFilter.vue';
import { useRelativeUpdatedLabel } from '@/composables/useRelativeUpdatedLabel';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { JobFamily } from '@/components/position/job-family/job-family';

const router = useRouter();
const goCreate = () => router.push({ name: 'job-family-create' });
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const searchKeyword = ref('');
const selectedRows = ref<JobFamily[]>([]);
const bulkDeleting = ref(false);
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);

const emptyJobFamilyFilters = (): JobFamilyFilterValues => ({
  name: [],
});

const jobFamilyFilters = ref<JobFamilyFilterValues>(emptyJobFamilyFilters());

const tableComponentRef = ref<InstanceType<typeof JobFamilyTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = jobFamilyFilters.value;
  const activeFilters = [
    ...(filters.name?.length ? ['Name'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Job Families';
});

const { updatedLabel, handleTableRefreshed, start, stop } =
  useRelativeUpdatedLabel();

const applyFilters = (filters: JobFamilyFilterValues) => {
  jobFamilyFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  jobFamilyFilters.value = emptyJobFamilyFilters();
};

const handleBulkDelete = async () => {
  const ids = selectedRows.value
    .map((row) => row.id)
    .filter((id): id is string => typeof id === 'string' && id.length > 0);

  if (ids.length === 0) {
    notify({
      type: 'warning',
      message: 'Please select at least one Job Family record to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete Job Families',
    message: `Are you sure you want to delete ${ids.length} selected Job Family records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    bulkDeleting.value = true;
    await api.delete('/api/hcadmin/job-families/bulk-deletes', {
      data: { ids },
    });

    notify({
      type: 'success',
      message: `${ids.length} Job Family records deleted successfully.`,
    });

    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Job Families',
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
