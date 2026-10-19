<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Personal List</h5>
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
          <SearchInput v-model="searchKeyword" @search="triggerTableSearch" />
        </div>

        <div class="level-item filter-button-wrapper">
          <Button
            size="small"
            icon-left="fas fa-filter"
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
            size="small"
            icon-left="fas fa-sync-alt"
            @click="triggerTableSearch"
          />
        </div>

        <div class="level-item">
          <Button color="secondary" size="small" @click="goCreate">
            Add
          </Button>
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
  mobilePhone: '',
  gender: [],
});

const tableComponentRef = ref<InstanceType<typeof EmployeeTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = employeeFilters.value;
  const activeFilters = [
    ...(filters.name.length ? ['Full Name'] : []),
    ...(filters.employeeNo.length ? ['Employee No'] : []),
    ...(filters.email.length ? ['Email'] : []),
    ...(filters.gender.length ? ['Gender'] : []),
    ...(filters.mobilePhone.trim() ? ['No. Handphone'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Accounts';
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

const applyFilters = (filters: EmployeeFilterValues) => {
  employeeFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  employeeFilters.value = {
    name: [],
    employeeNo: [],
    email: [],
    mobilePhone: '',
    gender: [],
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
