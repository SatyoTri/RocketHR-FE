<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="addressCode"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
  >
    <!-- 1. Address No (API /api/hcadmin/addresses) -->
    <template #group-addressCode="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.addressCode"
        url="/api/hcadmin/addresses"
        label-key="addressCode"
        value-key="addressCode"
        search-placeholder="Search address numbers..."
        :active="active"
      />
    </template>

    <!-- 2. Employee Name (API /api/hcadmin/employees) -->
    <template #group-employeeName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employeeName"
        url="/api/hcadmin/employees"
        label-key="name"
        value-key="name"
        search-placeholder="Search employee names..."
        :active="active"
      />
    </template>

    <!-- 3. Address (Input Field) -->
    <template #group-address>
      <CompactField
        v-model="draftFilters.address"
        label="Address"
        type="text"
        placeholder="Enter address..."
        column-class="is-12"
      />
    </template>

    <!-- 4. Address Type (Input Field) -->
    <template #group-type>
      <CompactField
        v-model="draftFilters.type"
        label="Address Type"
        type="text"
        placeholder="Enter address type..."
        column-class="is-12"
      />
    </template>

    <!-- 5. Phone (Input Field) -->
    <template #group-phone>
      <CompactField
        v-model="draftFilters.phone"
        label="Phone"
        type="tel"
        placeholder="Enter phone number..."
        column-class="is-12"
      />
    </template>

    <!-- 6. Postal Code (Input Field) -->
    <template #group-zipCode>
      <CompactField
        v-model="draftFilters.zipCode"
        label="Postal Code"
        type="text"
        placeholder="Enter postal code..."
        column-class="is-12"
      />
    </template>
  </FilterPopoverLayout>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import PaginatedCheckboxList from '@/components/~global/PaginatedCheckboxList.vue';
import FilterPopoverLayout from '@/components/~global/FilterPopoverLayout.vue';

export interface AddressFilterValues {
  addressCode: string[];
  employeeName: string[];
  address: string;
  type: string;
  phone: string;
  zipCode: string;
}

const props = defineProps<{
  open: boolean;
  filters: AddressFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: AddressFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'addressCode', label: 'Address No' },
  { key: 'employeeName', label: 'Employee Name' },
  { key: 'address', label: 'Address' },
  { key: 'type', label: 'Address Type' },
  { key: 'phone', label: 'Phone' },
  { key: 'zipCode', label: 'Postal Code' },
];

const emptyFilters = (): AddressFilterValues => ({
  addressCode: [],
  employeeName: [],
  address: '',
  type: '',
  phone: '',
  zipCode: '',
});

const draftFilters = reactive<AddressFilterValues>(emptyFilters());

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        addressCode: [...(props.filters.addressCode || [])],
        employeeName: [...(props.filters.employeeName || [])],
        address: props.filters.address || '',
        type: props.filters.type || '',
        phone: props.filters.phone || '',
        zipCode: props.filters.zipCode || '',
      });
    }
  }
);

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    addressCode: [...draftFilters.addressCode],
    employeeName: [...draftFilters.employeeName],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
