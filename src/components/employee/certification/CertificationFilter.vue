<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="name"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
  >
    <!-- 1. Certification Name (Input Field) -->
    <template #group-name>
      <CompactField
        v-model="draftFilters.name"
        label="Certification Name"
        type="text"
        placeholder="Enter certification name..."
        column-class="is-12"
      />
    </template>

    <!-- 2. Type (Input Field) -->
    <template #group-type>
      <CompactField
        v-model="draftFilters.type"
        label="Type"
        type="text"
        placeholder="Enter certification type..."
        column-class="is-12"
      />
    </template>

    <!-- 3. Principle (Input Field) -->
    <template #group-principle>
      <CompactField
        v-model="draftFilters.principle"
        label="Principle"
        type="text"
        placeholder="Enter principle..."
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

export interface CertificationFilterValues {
  name: string;
  type: string;
  principle: string;
  employeeName: string[];
}

const props = defineProps<{
  open: boolean;
  filters: CertificationFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: CertificationFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'name', label: 'Certification Name' },
  { key: 'type', label: 'Type' },
  { key: 'principle', label: 'Principle' },
  { key: 'employeeName', label: 'Employee Name' },
];

const emptyFilters = (): CertificationFilterValues => ({
  name: '',
  type: '',
  principle: '',
  employeeName: [],
});

const draftFilters = reactive<CertificationFilterValues>(emptyFilters());

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        name: props.filters.name || '',
        type: props.filters.type || '',
        principle: props.filters.principle || '',
        employeeName: [...(props.filters.employeeName || [])],
      });
    }
  }
);

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    employeeName: [...draftFilters.employeeName],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
