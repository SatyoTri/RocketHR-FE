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
  relationship: string[];
  username: string[];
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

const applyFilters = (filters: Record<string, string[]>) => {
  emit('apply', {
    name: filters.name ?? [],
    employeeName: filters.employeeName ?? [],
    relationship: filters.relationship ?? [],
    username: filters.username ?? [],
  });
};

const filterGroups: SelectableRecordFilterGroup[] = [
  { key: 'name', label: 'Family Name' },
  { key: 'employeeName', label: 'Employee Name' },
  { key: 'relationship', label: 'Relationship' },
  { key: 'username', label: 'Employee No' },
].map((group) => ({
  ...group,
  url: '/api/hcadmin/families',
  searchPlaceholder: `Search ${group.label.toLowerCase()}...`,
}));
</script>
