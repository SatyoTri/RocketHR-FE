<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="name"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
  >
    <!-- 1. Family Name (API /api/hcadmin/families atau Input) -->
    <template #group-name>
      <CompactField
        v-model="draftFilters.name"
        label="Family Name"
        type="text"
        placeholder="Enter family member name..."
        column-class="is-12"
      />
    </template>

    <!-- 2. Employee Name (API /api/hcadmin/employees) -->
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

    <!-- 3. Relationship (Input Field) -->
    <template #group-relationship>
      <CompactField
        v-model="draftFilters.relationship"
        label="Relationship"
        type="text"
        placeholder="Enter relationship (e.g. Spouse, Child)..."
        column-class="is-12"
      />
    </template>

    <!-- 4. Employee No (Input Field) -->
    <template #group-username>
      <CompactField
        v-model="draftFilters.username"
        label="Employee No"
        type="text"
        placeholder="Enter employee number..."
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

export interface FamilyFilterValues {
  name: string;
  employeeName: string[];
  relationship: string;
  username: string;
}

const props = defineProps<{
  open: boolean;
  filters: FamilyFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: FamilyFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'name', label: 'Family Name' },
  { key: 'employeeName', label: 'Employee Name' },
  { key: 'relationship', label: 'Relationship' },
  { key: 'username', label: 'Employee No' },
];

const emptyFilters = (): FamilyFilterValues => ({
  name: '',
  employeeName: [],
  relationship: '',
  username: '',
});

const draftFilters = reactive<FamilyFilterValues>(emptyFilters());

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        name: props.filters.name || '',
        employeeName: [...(props.filters.employeeName || [])],
        relationship: props.filters.relationship || '',
        username: props.filters.username || '',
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
