<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="employmentNo"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
  >
    <template #group-employmentNo="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employmentNo"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="name"
        search-placeholder="Search employment numbers..."
        :active="active"
      />
    </template>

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

    <template #group-employeeStatus>
      <CompactField
        v-model="draftFilters.employeeStatus"
        label="Employee Status"
        type="text"
        placeholder="Enter employee status (e.g. Permanent, Contract)..."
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

export interface EmploymentFilterValues {
  employmentNo: string[];
  employeeName: string[];
  employeeStatus: string;
}

const props = defineProps<{
  open: boolean;
  filters: EmploymentFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: EmploymentFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'employmentNo', label: 'Employment No' },
  { key: 'employeeName', label: 'Employee Name' },
  { key: 'employeeStatus', label: 'Employee Status' },
];

const emptyFilters = (): EmploymentFilterValues => ({
  employmentNo: [],
  employeeName: [],
  employeeStatus: '',
});

const draftFilters = reactive<EmploymentFilterValues>(emptyFilters());

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        employmentNo: [...(props.filters.employmentNo || [])],
        employeeName: [...(props.filters.employeeName || [])],
        employeeStatus: props.filters.employeeStatus || '',
      });
    }
  }
);

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    employmentNo: [...draftFilters.employmentNo],
    employeeName: [...draftFilters.employeeName],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
