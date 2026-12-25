<template>
  <section>
    <ListPageToolbar
      v-model:search-keyword="searchKeyword"
      v-model:is-filter-open="isFilterOpen"
      title="Personal List"
      stacked-summary
      :filter-summary="filterSummary"
      :last-refreshed-at="lastRefreshedAt"
      search-placeholder="Search name, email, or phone..."
      :active-filter-count="activeFilterCount"
      create-label="Add Personal"
      create-permission="employee.employee-list.create"
      delete-permission="employee.employee-list.delete"
      create-icon
      danger-delete
      @search="triggerTableSearch"
      @refresh="triggerTableSearch"
      @create="goCreate"
      @delete="triggerBulkDelete"
    >
      <template #title-extra>
        <div
          v-if="totalEmployees !== null"
          class="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink-primary shadow-2xs"
        >
          <i class="fas fa-users text-[11px] text-brand-action"></i>
          <span class="tabular-nums">{{ totalEmployees }} Total Employees</span>
        </div>
      </template>

      <template #filter-popover>
        <EmployeeFilter
          :open="isFilterOpen"
          :filters="employeeFilters"
          @close="isFilterOpen = false"
          @apply="applyFilters"
          @clear="clearFilters"
        />
      </template>

      <template #actions-before>
        <Button
          color="secondary"
          size="small"
          :icon-left-component="CloudUpload"
          permission="employee.employee-list.create"
          @click="goBulkOnboarding"
        >
          Bulk Onboarding
        </Button>

        <Button
          color="primary"
          size="small"
          icon-left="fas fa-magic"
          permission="employee.employee-list.create"
          @click="goOnboarding"
        >
          Onboarding Karyawan
        </Button>
      </template>
    </ListPageToolbar>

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
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import type { EmployeeFilterValues } from '@/components/employee/EmployeeFilter.vue';
import EmployeeTable from '@/components/employee/EmployeeTable.vue';
import EmployeeFilter from '@/components/employee/EmployeeFilter.vue';
import Button from '@/components/~global/Button.vue';
import ListPageToolbar from '@/components/~global/ListPageToolbar.vue';
import { CloudUpload } from '@iconoir/vue';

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
};
</script>
