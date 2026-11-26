<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Job Title Group List</h5>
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
            placeholder="Search Job Title Group..."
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
          <JobTitleGroupFilter
            :open="isFilterOpen"
            :filters="jobTitleGroupFilters"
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
            permission="position.job-title-group.create"
            @click="goCreate"
          >
            Add Job Title Group
          </Button>
        </div>

        <Button
          color="secondary"
          size="small"
          permission="position.job-title-group.delete"
          @click="handleBulkDelete"
        >
          Delete
        </Button>
      </div>
    </div>

    <JobTitleGroupTable
      ref="tableComponentRef"
      v-model:selected="selectedRows"
      :search-keyword="searchKeyword"
      :filters="jobTitleGroupFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import { Filter, Refresh } from '@iconoir/vue';
import JobTitleGroupTable from '@/components/position/job-title-group/JobTitleGroupTable.vue';
import JobTitleGroupFilter, {
  type JobTitleGroupFilterValues,
} from '@/components/position/job-title-group/JobTitleGroupFilter.vue';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { JobTitleGroup } from '@/components/position/job-title-group/job-title-group';

const router = useRouter();
const goCreate = () => router.push({ name: 'job-title-group-create' });

const { notify } = useNotify();
const { confirm } = useConfirmDialog();
const loading = ref(false);
const selectedRows = ref<JobTitleGroup[]>([]);

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
const currentTime = ref(Date.now());

let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

const emptyJobTitleGroupFilters = (): JobTitleGroupFilterValues => ({
  name: [],
});

const jobTitleGroupFilters = ref<JobTitleGroupFilterValues>(
  emptyJobTitleGroupFilters()
);

const tableComponentRef = ref<InstanceType<typeof JobTitleGroupTable> | null>(
  null
);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = jobTitleGroupFilters.value;
  const activeFilters = [
    ...(filters.name?.length ? ['Name'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Job Title Groups';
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

const applyFilters = (filters: JobTitleGroupFilterValues) => {
  jobTitleGroupFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  jobTitleGroupFilters.value = emptyJobTitleGroupFilters();
};

const handleTableRefreshed = (timestamp: number) => {
  lastRefreshedAt.value = timestamp;
  currentTime.value = Date.now();
};

const handleBulkDelete = async () => {
  if (selectedRows.value.length === 0) {
    notify({
      type: 'warning',
      message: 'Please select at least one job title group record to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete Job Title Group Records',
    message: `Are you sure you want to delete ${selectedRows.value.length} selected job title group records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    loading.value = true;
    const idsToDelete = selectedRows.value.map((row) => row.id);

    await api.delete('/api/hcadmin/job-title-groups/bulk-deletes', {
      data: { ids: idsToDelete },
    });

    notify({
      type: 'success',
      message: `${selectedRows.value.length} job title group records deleted successfully.`,
    });

    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to delete job title group records';
    notify({
      type: 'error',
      message,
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
