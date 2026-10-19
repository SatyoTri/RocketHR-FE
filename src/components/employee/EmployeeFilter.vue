<!-- Misalnya: EmployeeFilterPopover.vue -->
<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="name"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
  >
    <template #group-name="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.name"
        url="/api/hcadmin/employees"
        label-key="name"
        value-key="name"
        search-placeholder="Search employee names..."
        :active="active"
      />
    </template>

    <template #group-employmentName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employeeNo"
        url="/api/hcadmin/employments"
        :label-key="(item: any) => `${item.name} - ${item.employee?.name ?? ''}`"
        value-key="name"
        sort-by="name"
        search-placeholder="Search employment numbers..."
        :active="active"
      />
    </template>

    <template #group-email="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.email"
        url="/api/hcadmin/employees"
        label-key="email"
        value-key="email"
        search-placeholder="Search employee emails..."
        :active="active"
      />
    </template>

    <template #group-gender="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.gender"
        :options="genderOptions"
        label-key="label"
        value-key="value"
        search-placeholder="Search gender..."
        :active="active"
      />
    </template>

    <template #group-mobilePhone1>
      <CompactField
        v-model="draftFilters.mobilePhone"
        label="No. Handphone"
        type="tel"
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

type EmployeeFilterKey =
  | 'name'
  | 'employeeNo'
  | 'gender'
  | 'email'
  | 'mobilePhone1';

export interface EmployeeFilterValues {
  name: string[];
  employeeNo: string[];
  email: string[];
  mobilePhone: string;
  gender: string[];
}

const props = defineProps<{
  open: boolean;
  filters: EmployeeFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: EmployeeFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'name', label: 'Full Name' },
  { key: 'employmentName', label: 'Employee No' },
  { key: 'gender', label: 'Gender' },
  { key: 'email', label: 'Email' },
  { key: 'mobilePhone1', label: 'No. Handphone' },
];

const genderOptions = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
];

const emptyFilters = (): EmployeeFilterValues => ({
  name: [],
  employeeNo: [],
  email: [],
  mobilePhone: '',
  gender: [],
});

const draftFilters = reactive<EmployeeFilterValues>(emptyFilters());

// Sinkronisasi data awal saat popover dibuka
watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        name: [...props.filters.name],
        employeeNo: [...props.filters.employeeNo],
        email: [...props.filters.email],
        gender: [...props.filters.gender],
      });
    }
  }
);

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    name: [...draftFilters.name],
    employeeNo: [...draftFilters.employeeNo],
    email: [...draftFilters.email],
    gender: [...draftFilters.gender],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
