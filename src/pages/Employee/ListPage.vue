<template>
  <section>
    <!-- Page Title & Total Pill -->
    <div class="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h5 class="title text-h3 mb-0.5 text-brand-primary">Personal List</h5>
        <p class="text-xs text-ink-muted">
          {{ filterSummary }} &bull;
          <RelativeTimeFormat :timestamp="lastRefreshedAt" />
        </p>
      </div>

      <div
        v-if="totalEmployees !== null"
        class="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink-primary shadow-2xs"
      >
        <i class="fas fa-users text-[11px] text-brand-action"></i>
        <span class="tabular-nums">{{ totalEmployees }} Total Employees</span>
      </div>
    </div>

    <!-- Unified Toolbar Card -->
    <div class="level mb-4">
      <div class="level-left flex-1 flex-wrap gap-2">
        <div class="level-item w-full sm:w-80">
          <SearchInput
            v-model="searchKeyword"
            placeholder="Search name, email, or phone..."
            @search="triggerTableSearch"
          />
        </div>

        <div class="level-item filter-button-wrapper">
          <Button
            color="secondary"
            size="small"
            :icon-left-component="Filter"
            @click="isFilterOpen = true"
          >
            {{ activeFilterCount > 0 ? `Filter: ${activeFilterCount}` : 'Filter: All' }}
          </Button>
          <EmployeeFilter
            :open="isFilterOpen"
            :filters="employeeFilters"
            @close="isFilterOpen = false"
            @apply="applyFilters"
            @clear="clearFilters"
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            :icon-left-component="Refresh"
            title="Refresh"
            @click="triggerTableSearch"
          />
        </div>
      </div>

      <div class="level-right">
        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            :icon-left-component="CloudUpload"
            permission="employee.employee-list.create"
            @click="goBulkOnboarding"
          >
            Bulk Onboarding
          </Button>
        </div>

        <div class="level-item">
          <Button
            color="primary"
            size="small"
            icon-left="fas fa-magic"
            permission="employee.employee-list.create"
            @click="goOnboarding"
          >
            Onboarding Karyawan
          </Button>
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            :icon-left-component="Plus"
            permission="employee.employee-list.create"
            @click="goCreate"
          >
            Add Personal
          </Button>
        </div>

        <div class="level-item">
          <Button
            color="danger"
            light
            size="small"
            :icon-left-component="Trash"
            permission="employee.employee-list.delete"
            @click="triggerBulkDelete"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>

    <EmployeeTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="employeeFilters"
      @refreshed="handleTableRefreshed"
      @total-change="totalEmployees = $event"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import type { EmployeeFilterValues } from '@/components/employee/EmployeeFilter.vue';
import EmployeeTable from '@/components/employee/EmployeeTable.vue';
import EmployeeFilter from '@/components/employee/EmployeeFilter.vue';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import RelativeTimeFormat from '@/components/~global/RelativeTimeFormat.vue';
import { CloudUpload, Filter, Plus, Refresh, Trash } from '@iconoir/vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'employee-create' });
const goOnboarding = () => router.push({ name: 'employee-onboarding' });
const goBulkOnboarding = () =>
  router.push({ name: 'employee-bulk-onboarding' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
const totalEmployees = ref<number | null>(null);
const currentTime = ref(Date.now());

let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

const employeeFilters = ref<EmployeeFilterValues>({
  name: [],
  employeeNo: [],
  email: [],
  mobilePhone: [],
  gender: [],
  employeeStatus: false,
});

const tableComponentRef = ref<InstanceType<typeof EmployeeTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const triggerBulkDelete = () => {
  tableComponentRef.value?.handleBulkDelete();
};

const activeFiltersList = computed(() => {
  const filters = employeeFilters.value;
  return [
    ...(filters.name.length ? ['Full Name'] : []),
    ...(filters.employeeNo.length ? ['Employee No'] : []),
    ...(filters.email.length ? ['Email'] : []),
    ...(filters.gender.length ? ['Gender'] : []),
    ...(filters.mobilePhone.length ? ['No. Handphone'] : []),
    ...(filters.employeeStatus ? ['Active Status'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];
});

const activeFilterCount = computed(() => activeFiltersList.value.length);

const filterSummary = computed(() => {
  return activeFiltersList.value.length
    ? `Filtered by: ${activeFiltersList.value.join(', ')}`
    : 'Filtered by: All Employees';
});

const applyFilters = (filters: EmployeeFilterValues) => {
  employeeFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  employeeFilters.value = {
    name: [],
    employeeNo: [],
    email: [],
    mobilePhone: [],
    gender: [],
    employeeStatus: false,
  };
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
