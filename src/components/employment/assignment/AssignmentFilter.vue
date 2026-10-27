<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="assignmentNo"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
  >
    <template #group-assignmentNo="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.assignmentNo"
        url="/api/hcadmin/assignments"
        label-key="name"
        value-key="name"
        search-placeholder="Search assignment numbers..."
        :active="active"
      />
    </template>

    <template #group-actionType>
      <CompactField
        v-model="draftFilters.actionType"
        label="Action Type"
        type="text"
        placeholder="Enter action type..."
        column-class="is-12"
      />
    </template>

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

    <template #group-letterNumber>
      <CompactField
        v-model="draftFilters.letterNumber"
        label="Letter No"
        type="text"
        placeholder="Enter letter number..."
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

export interface AssignmentFilterValues {
  assignmentNo: string[];
  actionType: string;
  employmentNo: string[];
  letterNumber: string;
}

const props = defineProps<{
  open: boolean;
  filters: AssignmentFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: AssignmentFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'assignmentNo', label: 'Assignment No' },
  { key: 'actionType', label: 'Action Type' },
  { key: 'employmentNo', label: 'Employment No' },
  { key: 'letterNumber', label: 'Letter No' },
];

const emptyFilters = (): AssignmentFilterValues => ({
  assignmentNo: [],
  actionType: '',
  employmentNo: [],
  letterNumber: '',
});

const draftFilters = reactive<AssignmentFilterValues>(emptyFilters());

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        assignmentNo: [...(props.filters.assignmentNo || [])],
        actionType: props.filters.actionType || '',
        employmentNo: [...(props.filters.employmentNo || [])],
        letterNumber: props.filters.letterNumber || '',
      });
    }
  }
);

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    assignmentNo: [...draftFilters.assignmentNo],
    employmentNo: [...draftFilters.employmentNo],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
