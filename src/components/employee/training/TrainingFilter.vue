<template>
  <SelectableRecordFilter
    :open="open"
    :filters="filters"
    :groups="filterGroups"
    select-all-url="/api/hcadmin/trainings/select-all"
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

export interface TrainingFilterValues extends Record<string, string[]> {
  trainingCode: string[];
  trainingCourse: string[];
  trainingInstitution: string[];
  employeeName: string[];
  employmentName: string[];
}

defineProps<{
  open: boolean;
  filters: TrainingFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: TrainingFilterValues];
  clear: [];
}>();

const formatEmploymentLabel = (option: Record<string, unknown>): string => {
  const empNo = String(option.name ?? '');
  const employee = option.employee as { name?: string } | null | undefined;
  return employee?.name ? `${empNo} - ${employee.name}` : empNo;
};

const applyFilters = (filters: Record<string, string[]>) => {
  emit('apply', {
    trainingCode: filters.trainingCode ?? [],
    trainingCourse: filters.trainingCourse ?? [],
    trainingInstitution: filters.trainingInstitution ?? [],
    employeeName: filters.employeeName ?? [],
    employmentName: filters.employmentName ?? [],
  });
};

const filterGroups: SelectableRecordFilterGroup[] = [
  { key: 'trainingCode', label: 'Training Code' },
  { key: 'trainingCourse', label: 'Training Course' },
  { key: 'trainingInstitution', label: 'Institution' },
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
  url: group.url ?? '/api/hcadmin/trainings',
  searchPlaceholder: `Search ${group.label.toLowerCase()}...`,
}));
</script>
