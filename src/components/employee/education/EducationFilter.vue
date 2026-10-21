<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="educationCode"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
  >
    <!-- 1. Education No (From API /api/hcadmin/educations) -->
    <template #group-educationCode="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.educationCode"
        url="/api/hcadmin/educations"
        label-key="educationCode"
        value-key="educationCode"
        search-placeholder="Search education numbers..."
        :active="active"
      />
    </template>

    <!-- 2. Full Name (From API /api/hcadmin/employees) -->
    <template #group-fullName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.fullName"
        url="/api/hcadmin/employees"
        label-key="name"
        value-key="name"
        search-placeholder="Search employee names..."
        :active="active"
      />
    </template>

    <!-- 3. Faculty (Input Field) -->
    <template #group-faculty>
      <CompactField
        v-model="draftFilters.faculty"
        label="Faculty"
        type="text"
        placeholder="Enter faculty..."
        column-class="is-12"
      />
    </template>

    <!-- 4. Major (Input Field) -->
    <template #group-major>
      <CompactField
        v-model="draftFilters.major"
        label="Major"
        type="text"
        placeholder="Enter major..."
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

export interface EducationFilterValues {
  educationCode: string[];
  fullName: string[];
  faculty: string;
  major: string;
}

const props = defineProps<{
  open: boolean;
  filters: EducationFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: EducationFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'educationCode', label: 'Education No' },
  { key: 'fullName', label: 'Full Name' },
  { key: 'faculty', label: 'Faculty' },
  { key: 'major', label: 'Major' },
];

const emptyFilters = (): EducationFilterValues => ({
  educationCode: [],
  fullName: [],
  faculty: '',
  major: '',
});

const draftFilters = reactive<EducationFilterValues>(emptyFilters());

// Sync state awal saat popover dibuka
watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        educationCode: [...(props.filters.educationCode || [])],
        fullName: [...(props.filters.fullName || [])],
        faculty: props.filters.faculty || '',
        major: props.filters.major || '',
      });
    }
  }
);

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    educationCode: [...draftFilters.educationCode],
    fullName: [...draftFilters.fullName],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
