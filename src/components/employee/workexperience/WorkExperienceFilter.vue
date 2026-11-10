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

const applyFilters = (filters: Record<string, string[]>) => {
  emit('apply', {
    workExperienceCode: filters.workExperienceCode ?? [],
    companyName: filters.companyName ?? [],
    jobTittle: filters.jobTittle ?? [],
    employeeName: filters.employeeName ?? [],
    startYear: filters.startYear ?? [],
    endYear: filters.endYear ?? [],
  });
};

const filterGroups: SelectableRecordFilterGroup[] = [
  { key: 'workExperienceCode', label: 'Work Experience No' },
  { key: 'companyName', label: 'Company Name' },
  { key: 'jobTittle', label: 'Job Title' },
  { key: 'employeeName', label: 'Employee Name' },
  { key: 'startYear', label: 'Start Year' },
  { key: 'endYear', label: 'End Year' },
].map((group) => ({
  ...group,
  url: '/api/hcadmin/workexperiences',
  searchPlaceholder: `Search ${group.label.toLowerCase()}...`,
}));
</script>
