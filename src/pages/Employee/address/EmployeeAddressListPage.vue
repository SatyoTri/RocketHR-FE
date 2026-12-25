<template>
  <section>
    <ListPageToolbar
      v-model:search-keyword="searchKeyword"
      v-model:is-filter-open="isFilterOpen"
      :filter-summary="filterSummary"
      :last-refreshed-at="lastRefreshedAt"
      create-label="Add Address"
      create-permission="employee.address.create"
      delete-permission="employee.address.delete"
      @search="triggerTableSearch"
      @refresh="triggerTableSearch"
      @create="goCreate"
      @delete="triggerBulkDelete"
    >
      <template #filter-popover>
        <AddressFilter
          :open="isFilterOpen"
          :filters="addressFilters"
          :employee-id="String(route.params.id)"
          @close="isFilterOpen = false"
          @apply="applyFilters"
          @clear="clearFilters"
        />
      </template>
    </ListPageToolbar>

    <AddressTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="addressFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { AddressFilterValues } from '@/components/employee/address/AddressFilter.vue';
import AddressTable from '@/components/employee/address/AddressTable.vue';
import AddressFilter from '@/components/employee/address/AddressFilter.vue';
import ListPageToolbar from '@/components/~global/ListPageToolbar.vue';

const router = useRouter();
const route = useRoute();
const goCreate = () => router.push({ name: 'employee-address-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);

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
};

const triggerBulkDelete = () => {
  tableComponentRef.value?.handleBulkDelete();
};
</script>
