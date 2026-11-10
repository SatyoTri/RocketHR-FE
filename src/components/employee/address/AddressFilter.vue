<template>
  <SelectableRecordFilter
    :open="open"
    :filters="filters"
    :groups="filterGroups"
    select-all-url="/api/hcadmin/addresses/select-all"
    :employee-id="employeeId"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="emit('clear')"
  />
</template>

<script setup lang="ts">
import SelectableRecordFilter, {
  type SelectableRecordFilterGroup,
} from '@/components/~global/SelectableRecordFilter.vue';

export interface AddressFilterValues extends Record<string, string[]> {
  addressCode: string[];
  employeeName: string[];
  address: string[];
  type: string[];
  phone: string[];
  zipCode: string[];
}

defineProps<{
  open: boolean;
  filters: AddressFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: AddressFilterValues];
  clear: [];
}>();

const applyFilters = (filters: Record<string, string[]>) => {
  emit('apply', {
    addressCode: filters.addressCode ?? [],
    employeeName: filters.employeeName ?? [],
    address: filters.address ?? [],
    type: filters.type ?? [],
    phone: filters.phone ?? [],
    zipCode: filters.zipCode ?? [],
  });
};

const filterGroups: SelectableRecordFilterGroup[] = [
  { key: 'addressCode', label: 'Address No' },
  { key: 'employeeName', label: 'Employee Name' },
  { key: 'address', label: 'Address' },
  { key: 'type', label: 'Address Type' },
  { key: 'phone', label: 'Phone', searchParamKey: 'phone' },
  { key: 'zipCode', label: 'Postal Code' },
].map((group) => ({
  ...group,
  url: '/api/hcadmin/addresses',
  searchPlaceholder: `Search ${group.label.toLowerCase()}...`,
}));
</script>
