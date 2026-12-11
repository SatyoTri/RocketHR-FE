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
  employmentName: string[];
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

const formatEmploymentLabel = (option: Record<string, unknown>): string => {
  const empNo = String(option.name ?? '');
  const employee = option.employee as { name?: string } | null | undefined;
  return employee?.name ? `${empNo} - ${employee.name}` : empNo;
};

const applyFilters = (filters: Record<string, string[]>) => {
  emit('apply', {
    addressCode: filters.addressCode ?? [],
    employeeName: filters.employeeName ?? [],
    employmentName: filters.employmentName ?? [],
    address: filters.address ?? [],
    type: filters.type ?? [],
    phone: filters.phone ?? [],
    zipCode: filters.zipCode ?? [],
  });
};

const filterGroups: SelectableRecordFilterGroup[] = [
  { key: 'addressCode', label: 'Address No' },
  { key: 'employeeName', label: 'Employee Name' },
  {
    key: 'employmentName',
    label: 'Employee No',
    url: '/api/hcadmin/employments',
    labelKey: formatEmploymentLabel,
    valueKey: 'name',
    sortBy: 'name',
    useEmployeeScope: false,
  },
  { key: 'address', label: 'Address' },
  { key: 'type', label: 'Address Type' },
  { key: 'phone', label: 'Phone', searchParamKey: 'phone' },
  { key: 'zipCode', label: 'Postal Code' },
].map((group) => ({
  ...group,
  url: group.url ?? '/api/hcadmin/addresses',
  searchPlaceholder: `Search ${group.label.toLowerCase()}...`,
}));
</script>
