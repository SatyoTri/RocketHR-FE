<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="trainingCode"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
  >
    <!-- 1. Training Code (API /api/hcadmin/trainings) -->
    <template #group-trainingCode="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.trainingCode"
        url="/api/hcadmin/trainings"
        label-key="trainingCode"
        value-key="trainingCode"
        search-placeholder="Search training codes..."
        :active="active"
      />
    </template>

    <!-- 2. Training Course (Input Field) -->
    <template #group-trainingCourse>
      <CompactField
        v-model="draftFilters.trainingCourse"
        label="Training Course"
        type="text"
        placeholder="Enter training course..."
        column-class="is-12"
      />
    </template>

    <!-- 3. Training Institution (Input Field) -->
    <template #group-trainingInstitution>
      <CompactField
        v-model="draftFilters.trainingInstitution"
        label="Institution"
        type="text"
        placeholder="Enter training institution..."
        column-class="is-12"
      />
    </template>

    <!-- 4. Employee Name (API /api/hcadmin/employees) -->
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
  </FilterPopoverLayout>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import PaginatedCheckboxList from '@/components/~global/PaginatedCheckboxList.vue';
import FilterPopoverLayout from '@/components/~global/FilterPopoverLayout.vue';

export interface TrainingFilterValues {
  trainingCode: string[];
  trainingCourse: string;
  trainingInstitution: string;
  employeeName: string[];
}

const props = defineProps<{
  open: boolean;
  filters: TrainingFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: TrainingFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'trainingCode', label: 'Training Code' },
  { key: 'trainingCourse', label: 'Training Course' },
  { key: 'trainingInstitution', label: 'Institution' },
  { key: 'employeeName', label: 'Employee Name' },
];

const emptyFilters = (): TrainingFilterValues => ({
  trainingCode: [],
  trainingCourse: '',
  trainingInstitution: '',
  employeeName: [],
});

const draftFilters = reactive<TrainingFilterValues>(emptyFilters());

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        trainingCode: [...(props.filters.trainingCode || [])],
        trainingCourse: props.filters.trainingCourse || '',
        trainingInstitution: props.filters.trainingInstitution || '',
        employeeName: [...(props.filters.employeeName || [])],
      });
    }
  }
);

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    trainingCode: [...draftFilters.trainingCode],
    employeeName: [...draftFilters.employeeName],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
