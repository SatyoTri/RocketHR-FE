<template>
  <SelectableRecordFilter
    :open="open"
    :filters="filters"
    :groups="filterGroups"
    select-all-url="/api/hcadmin/families/select-all"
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

export interface FamilyFilterValues extends Record<string, string[]> {
  name: string[];
  employeeName: string[];
  employmentName: string[];
  relationship: string[];
}

defineProps<{
  open: boolean;
  filters: FamilyFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: FamilyFilterValues];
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
    employeeName: filters.employeeName ?? [],
    employmentName: filters.employmentName ?? [],
    relationship: filters.relationship ?? [],
  });
};

const filterGroups: SelectableRecordFilterGroup[] = [
  { key: 'name', label: 'Family Name' },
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
  {
    key: 'relationship',
    label: 'Relationship',
    searchParamKey: 'relationshipSearch',
  },
].map((group) => ({
  ...group,
  url: group.url ?? '/api/hcadmin/families',
  searchPlaceholder: `Search ${group.label.toLowerCase()}...`,
}));
</script>
