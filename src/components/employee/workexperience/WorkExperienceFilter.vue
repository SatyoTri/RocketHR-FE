<template>
  <SelectableRecordFilter
    :open="open"
    :filters="filters"
    :groups="filterGroups"
    select-all-url="/api/hcadmin/workexperiences/select-all"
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

export interface WorkExperienceFilterValues extends Record<string, string[]> {
  workExperienceCode: string[];
  companyName: string[];
  jobTittle: string[];
  employeeName: string[];
  employmentName: string[];
  startYear: string[];
  endYear: string[];
}

defineProps<{
  open: boolean;
  filters: WorkExperienceFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: WorkExperienceFilterValues];
  clear: [];
}>();

const formatEmploymentLabel = (option: Record<string, unknown>): string => {
  const empNo = String(option.name ?? '');
  const employee = option.employee as { name?: string } | null | undefined;
  return employee?.name ? `${empNo} - ${employee.name}` : empNo;
};

const applyFilters = (filters: Record<string, string[]>) => {
  emit('apply', {
    workExperienceCode: filters.workExperienceCode ?? [],
    companyName: filters.companyName ?? [],
    jobTittle: filters.jobTittle ?? [],
    employeeName: filters.employeeName ?? [],
    employmentName: filters.employmentName ?? [],
    startYear: filters.startYear ?? [],
    endYear: filters.endYear ?? [],
  });
};

const filterGroups: SelectableRecordFilterGroup[] = [
  { key: 'workExperienceCode', label: 'Work Experience No' },
  { key: 'companyName', label: 'Company Name' },
  { key: 'jobTittle', label: 'Job Title' },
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
    key: 'startYear',
    label: 'Start Year',
    searchParamKey: 'startYearSearch',
  },
  {
    key: 'endYear',
    label: 'End Year',
    searchParamKey: 'endYearSearch',
  },
].map((group) => ({
  ...group,
  url: group.url ?? '/api/hcadmin/workexperiences',
  searchPlaceholder: `Search ${group.label.toLowerCase()}...`,
}));
</script>
