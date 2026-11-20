<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="requestNo"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
  >
    <template #group-requestNo="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.requestNo"
        url="/api/hcadmin/assignment-requests"
        label-key="requestNo"
        value-key="requestNo"
        search-placeholder="Search request numbers..."
        :active="active"
      />
    </template>

    <template #group-employmentIds="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employmentIds"
        url="/api/hcadmin/employments"
        :label-key="
          (item: any) =>
            item.employee?.name
              ? `${item.name} - ${item.employee.name}`
              : item.name
        "
        value-key="id"
        search-placeholder="Search employee no or name..."
        :active="active"
      />
    </template>

    <template #group-actionRequest>
      <CompactField
        v-model="draftFilters.actionRequest"
        label="Transaction Type"
        type="text"
        placeholder="Enter transaction type..."
        column-class="is-12"
      />
    </template>

    <template #group-type>
      <CompactField
        v-model="draftFilters.type"
        label="Record Type"
        type="text"
        placeholder="Enter record type..."
        column-class="is-12"
      />
    </template>

    <template #group-status>
      <CompactField
        v-model="draftFilters.status"
        label="Status"
        type="text"
        placeholder="Enter status..."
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

export interface AssignmentRequestFilterValues {
  requestNo: string[];
  employmentIds: string[];
  employeeName: string[];
  actionRequest: string;
  status: string;
  type: string;
}

const props = defineProps<{
  open: boolean;
  filters: AssignmentRequestFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: AssignmentRequestFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'requestNo', label: 'Request No' },
  { key: 'employmentIds', label: 'Employee No' },
  { key: 'actionRequest', label: 'Transaction Type' },
  { key: 'type', label: 'Record Type' },
  { key: 'status', label: 'Status' },
];

const emptyFilters = (): AssignmentRequestFilterValues => ({
  requestNo: [],
  employmentIds: [],
  employeeName: [],
  actionRequest: '',
  status: '',
  type: '',
});

const draftFilters = reactive<AssignmentRequestFilterValues>(emptyFilters());

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        requestNo: [...(props.filters.requestNo || [])],
        employmentIds: [...(props.filters.employmentIds || [])],
        employeeName: [...(props.filters.employeeName || [])],
        actionRequest: props.filters.actionRequest || '',
        status: props.filters.status || '',
        type: props.filters.type || '',
      });
    }
  }
);

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    requestNo: [...draftFilters.requestNo],
    employmentIds: [...draftFilters.employmentIds],
    employeeName: [...draftFilters.employeeName],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
