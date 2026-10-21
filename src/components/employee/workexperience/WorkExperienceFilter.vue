<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="workExperienceCode"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
  >
    <!-- 1. Work Experience No (API /api/hcadmin/workexperiences) -->
    <template #group-workExperienceCode="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.workExperienceCode"
        url="/api/hcadmin/workexperiences"
        label-key="workExperienceCode"
        value-key="workExperienceCode"
        search-placeholder="Search experience numbers..."
        :active="active"
      />
    </template>

    <!-- 2. Company Name (Input Field) -->
    <template #group-companyName>
      <CompactField
        v-model="draftFilters.companyName"
        label="Company Name"
        type="text"
        placeholder="Enter company name..."
        column-class="is-12"
      />
    </template>

    <!-- 3. Job Title (Input Field) -->
    <template #group-jobTittle>
      <CompactField
        v-model="draftFilters.jobTittle"
        label="Job Title"
        type="text"
        placeholder="Enter job title..."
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

    <!-- 5. Start Year (Input Field) -->
    <template #group-startYear>
      <CompactField
        v-model="draftFilters.startYear"
        label="Start Year"
        type="text"
        placeholder="e.g. 2020"
        column-class="is-12"
      />
    </template>

    <!-- 6. End Year (Input Field) -->
    <template #group-endYear>
      <CompactField
        v-model="draftFilters.endYear"
        label="End Year"
        type="text"
        placeholder="e.g. 2023"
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

export interface WorkExperienceFilterValues {
  workExperienceCode: string[];
  companyName: string;
  jobTittle: string;
  employeeName: string[];
  startYear: string;
  endYear: string;
}

const props = defineProps<{
  open: boolean;
  filters: WorkExperienceFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: WorkExperienceFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'workExperienceCode', label: 'Work Experience No' },
  { key: 'companyName', label: 'Company Name' },
  { key: 'jobTittle', label: 'Job Title' },
  { key: 'employeeName', label: 'Employee Name' },
  { key: 'startYear', label: 'Start Year' },
  { key: 'endYear', label: 'End Year' },
];

const emptyFilters = (): WorkExperienceFilterValues => ({
  workExperienceCode: [],
  companyName: '',
  jobTittle: '',
  employeeName: [],
  startYear: '',
  endYear: '',
});

const draftFilters = reactive<WorkExperienceFilterValues>(emptyFilters());

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        workExperienceCode: [...(props.filters.workExperienceCode || [])],
        companyName: props.filters.companyName || '',
        jobTittle: props.filters.jobTittle || '',
        employeeName: [...(props.filters.employeeName || [])],
        startYear: props.filters.startYear || '',
        endYear: props.filters.endYear || '',
      });
    }
  }
);

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    workExperienceCode: [...draftFilters.workExperienceCode],
    employeeName: [...draftFilters.employeeName],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
