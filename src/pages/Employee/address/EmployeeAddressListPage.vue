<template>
  <section>
    <div class="mb-4"></div>

    <div class="level mb-4">
      <div class="level-left">
        <div class="level-item">
          <span class="is-size-7 has-text-grey">
            {{ filterSummary }} &bull;
            <RelativeTimeFormat :timestamp="lastRefreshedAt" />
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
            :icon-left-component="Filter"
            @click="isFilterOpen = true"
          >
            Filter
          </Button>
          <AddressFilter
            :open="isFilterOpen"
            :filters="addressFilters"
            :employee-id="String(route.params.id)"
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
            permission="employee.address.create"
            @click="goCreate"
          >
            Add Address
          </Button>
        </div>
        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            @click="triggerBulkDelete"
            permission="employee.address.delete"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>

    <AddressTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="addressFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { AddressFilterValues } from '@/components/employee/address/AddressFilter.vue';
import AddressTable from '@/components/employee/address/AddressTable.vue';
import AddressFilter from '@/components/employee/address/AddressFilter.vue';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import RelativeTimeFormat from '@/components/~global/RelativeTimeFormat.vue';
import { Filter, Refresh } from '@iconoir/vue';

const router = useRouter();
const route = useRoute();
const goCreate = () => router.push({ name: 'employee-address-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);
const currentTime = ref(Date.now());

let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

const emptyAddressFilters = (): AddressFilterValues => ({
  addressCode: [],
  employeeName: [],
  employmentName: [],
  address: [],
  type: [],
  phone: [],
  zipCode: [],
});

const addressFilters = ref<AddressFilterValues>(emptyAddressFilters());

const tableComponentRef = ref<InstanceType<typeof AddressTable> | null>(null);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = addressFilters.value;
  const activeFilters = [
    ...(filters.addressCode?.length ? ['Address No'] : []),
    ...(filters.employeeName?.length ? ['Employee Name'] : []),
    ...(filters.employmentName?.length ? ['Employee No'] : []),
    ...(filters.address?.length ? ['Address'] : []),
    ...(filters.type?.length ? ['Address Type'] : []),
    ...(filters.phone?.length ? ['Phone'] : []),
    ...(filters.zipCode?.length ? ['Postal Code'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Addresses';
});

const applyFilters = (filters: AddressFilterValues) => {
  addressFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  addressFilters.value = emptyAddressFilters();
};

const handleTableRefreshed = (timestamp: number) => {
  lastRefreshedAt.value = timestamp;
  currentTime.value = Date.now();
};

const triggerBulkDelete = () => {
  tableComponentRef.value?.handleBulkDelete();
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
