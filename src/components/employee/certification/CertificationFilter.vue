<template>
  <SelectableRecordFilter
    :open="open"
    :filters="filters"
    :groups="filterGroups"
    select-all-url="/api/hcadmin/certifications/select-all"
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

export interface CertificationFilterValues extends Record<string, string[]> {
  name: string[];
  type: string[];
  principle: string[];
  employeeName: string[];
  employmentName: string[];
}

defineProps<{
  open: boolean;
  filters: CertificationFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: CertificationFilterValues];
  clear: [];
}>();

const formatEmploymentLabel = (option: Record<string, unknown>): string => {
  const empNo = String(option.name ?? '');
  const employee = option.employee as { name?: string } | null | undefined;
  return employee?.name ? `${empNo} - ${employee.name}` : empNo;
};

const applyFilters = (filters: Record<string, string[]>) => {
  emit('apply', {
    name: filters.name ?? [],
    type: filters.type ?? [],
    principle: filters.principle ?? [],
    employeeName: filters.employeeName ?? [],
    employmentName: filters.employmentName ?? [],
  });
};

const filterGroups: SelectableRecordFilterGroup[] = [
  { key: 'name', label: 'Certification Name' },
  { key: 'type', label: 'Type' },
  { key: 'principle', label: 'Principle' },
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
].map((group) => ({
  ...group,
  url: group.url ?? '/api/hcadmin/certifications',
  searchPlaceholder: `Search ${group.label.toLowerCase()}...`,
}));
</script>
