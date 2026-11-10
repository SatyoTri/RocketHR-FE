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

const applyFilters = (filters: Record<string, string[]>) => {
  emit('apply', {
    trainingCode: filters.trainingCode ?? [],
    trainingCourse: filters.trainingCourse ?? [],
    trainingInstitution: filters.trainingInstitution ?? [],
    employeeName: filters.employeeName ?? [],
  });
};

const filterGroups: SelectableRecordFilterGroup[] = [
  { key: 'trainingCode', label: 'Training Code' },
  { key: 'trainingCourse', label: 'Training Course' },
  { key: 'trainingInstitution', label: 'Institution' },
  { key: 'employeeName', label: 'Employee Name' },
].map((group) => ({
  ...group,
  url: '/api/hcadmin/trainings',
  searchPlaceholder: `Search ${group.label.toLowerCase()}...`,
}));
</script>
