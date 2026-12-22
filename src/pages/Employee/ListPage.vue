<template>
  <section>
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h5 class="title text-h3 mb-0.5">Personal List</h5>
        <p class="text-xs text-ink-muted">
          Kelola direktori profil karyawan, informasi kontak, dan data personal.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <Button
          color="danger"
          outlined
          size="small"
          :icon-left-component="Trash"
          permission="employee.employee-list.delete"
          @click="triggerBulkDelete"
        >
          Delete
        </Button>
        <Button
          color="primary"
          size="small"
          :icon-left-component="Plus"
          permission="employee.employee-list.create"
          @click="goCreate"
        >
          Add Employee
        </Button>
      </div>
    </div>

    <div class="level mb-4">
      <div class="level-left">
        <div class="level-item">
          <span class="inline-flex items-center gap-2 text-xs text-ink-muted">
            <span class="h-1.5 w-1.5 rounded-full bg-brand-primary"></span>
            <span>
              {{ filterSummary }} &bull;
              <RelativeTimeFormat :timestamp="lastRefreshedAt" />
            </span>
          </span>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item w-64">
          <SearchInput v-model="searchKeyword" @search="triggerTableSearch" />
        </div>

        <div class="level-item filter-button-wrapper">
          <Button
            color="secondary"
            size="small"
            :icon-left-component="Filter"
            @click="isFilterOpen = true"
          >
            Filter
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
    </div>

    <EmployeeTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="employeeFilters"
      @refreshed="handleTableRefreshed"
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
import type { Employee } from '@/components/employee/Employee';
import RelativeTimeFormat from '@/components/~global/RelativeTimeFormat.vue';
import { Filter, Plus, Refresh, Trash } from '@iconoir/vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'employee-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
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

const filterSummary = computed(() => {
  const filters = employeeFilters.value;
  const activeFilters = [
    ...(filters.name.length ? ['Full Name'] : []),
    ...(filters.employeeNo.length ? ['Employee No'] : []),
    ...(filters.email.length ? ['Email'] : []),
    ...(filters.gender.length ? ['Gender'] : []),
    ...(filters.mobilePhone.length ? ['No. Handphone'] : []),
    ...(filters.employeeStatus ? ['Active Status'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Accounts';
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
