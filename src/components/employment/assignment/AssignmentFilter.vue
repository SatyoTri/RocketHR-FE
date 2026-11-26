<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="assignmentNo"
    :active-items-list="activeDisplayItems"
    :get-badge-count="getBadgeCount"
    :is-group-checked="isGroupChecked"
    :is-group-indeterminate="isGroupIndeterminate"
    :is-group-select-disabled="isGroupSelectDisabled"
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
    @remove-active-item="removeActiveItem"
    @toggle-group-select="handleToggleGroupSelect"
  >
    <template #group-assignmentNo="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.assignmentNo"
        url="/api/hcadmin/assignments"
        label-key="name"
        value-key="name"
        search-placeholder="Search assignment numbers..."
        :active="active"
        @loaded-values="loadedValuesByGroup.assignmentNo = $event"
        @search-change="searchByGroup.assignmentNo = $event"
      />
    </template>

    <template #group-actionType="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.actionType"
        :options="assignmentActionTypeOptions"
        label-key="label"
        value-key="value"
        search-placeholder="Search action types..."
        :active="active"
        @loaded-values="loadedValuesByGroup.actionType = $event"
        @search-change="searchByGroup.actionType = $event"
      />
    </template>

    <template #group-employmentNo="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employmentNo"
        url="/api/hcadmin/employments"
        :label-key="
          (item: any) =>
            item.employee?.name
              ? `${item.name} - ${item.employee.name}`
              : item.name
        "
        value-key="name"
        search-placeholder="Search employment numbers..."
        :active="active"
        @loaded-values="loadedValuesByGroup.employmentNo = $event"
        @search-change="searchByGroup.employmentNo = $event"
      />
    </template>

    <!-- <template #group-letterNumber>
      <CompactField
        v-model="draftFilters.letterNumber"
        label="Letter No"
        type="text"
        placeholder="Enter letter number..."
        column-class="is-12"
      />
    </template> -->

    <template #group-startDate>
      <div class="columns is-multiline is-mobile is-variable is-1">
        <DatePicker
          v-model="draftFilters.startDateFrom"
          label="From"
          column-class="is-6"
        />
        <DatePicker
          v-model="draftFilters.startDateTo"
          label="To"
          column-class="is-6"
        />
      </div>
    </template>

    <template #group-endDate>
      <div class="columns is-multiline is-mobile is-variable is-1">
        <DatePicker
          v-model="draftFilters.endDateFrom"
          label="From"
          column-class="is-6"
        />
        <DatePicker
          v-model="draftFilters.endDateTo"
          label="To"
          column-class="is-6"
        />
      </div>
    </template>
  </FilterPopoverLayout>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import PaginatedCheckboxList from '@/components/~global/PaginatedCheckboxList.vue';
import FilterPopoverLayout, {
  type ActiveDisplayItem,
} from '@/components/~global/FilterPopoverLayout.vue';
import { AssignmentActionType } from './assignment';

export interface AssignmentFilterValues {
  assignmentNo: string[];
  actionType: string[];
  employmentNo: string[];
  letterNumber: string;
  startDateFrom: number | null;
  startDateTo: number | null;
  endDateFrom: number | null;
  endDateTo: number | null;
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
  // { key: 'letterNumber', label: 'Letter No' },
  { key: 'startDate', label: 'Start Date' },
  { key: 'endDate', label: 'End Date' },
];

const emptyFilters = (): AssignmentFilterValues => ({
  assignmentNo: [],
  actionType: [],
  employmentNo: [],
  letterNumber: '',
  startDateFrom: null,
  startDateTo: null,
  endDateFrom: null,
  endDateTo: null,
});

const draftFilters = reactive<AssignmentFilterValues>(emptyFilters());

const loadedValuesByGroup = reactive({
  assignmentNo: [] as string[],
  actionType: [] as string[],
  employmentNo: [] as string[],
});

const searchByGroup = reactive({
  assignmentNo: '',
  actionType: '',
  employmentNo: '',
});

type MultiSelectGroup = keyof typeof loadedValuesByGroup;

const isMultiSelectGroup = (key: string): key is MultiSelectGroup =>
  key === 'assignmentNo' || key === 'actionType' || key === 'employmentNo';

const getMultiSelectGroup = (key: string) => {
  if (!isMultiSelectGroup(key)) return undefined;

  return {
    loadedValues: loadedValuesByGroup[key],
    selectedValues: draftFilters[key],
    setSelectedValues: (values: string[]) => {
      draftFilters[key] = values;
    },
  };
};

const assignmentActionTypeOptions = Object.values(AssignmentActionType).map(
  (value) => ({
    label: value,
    value,
  })
);

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        assignmentNo: [...(props.filters.assignmentNo || [])],
        actionType: [...(props.filters.actionType || [])],
        employmentNo: [...(props.filters.employmentNo || [])],
        letterNumber: props.filters.letterNumber || '',
        startDateFrom: props.filters.startDateFrom ?? null,
        startDateTo: props.filters.startDateTo ?? null,
        endDateFrom: props.filters.endDateFrom ?? null,
        endDateTo: props.filters.endDateTo ?? null,
      });
    }
  }
);

const formatDisplayDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

const getBadgeCount = (groupKey: string): number => {
  const group = getMultiSelectGroup(groupKey);
  if (group) return group.selectedValues.length;

  if (groupKey === 'letterNumber') {
    return draftFilters.letterNumber.trim() ? 1 : 0;
  }
  if (groupKey === 'startDate') {
    return (
      (draftFilters.startDateFrom ? 1 : 0) + (draftFilters.startDateTo ? 1 : 0)
    );
  }
  if (groupKey === 'endDate') {
    return (
      (draftFilters.endDateFrom ? 1 : 0) + (draftFilters.endDateTo ? 1 : 0)
    );
  }
  return 0;
};

const isGroupChecked = (groupKey: string): boolean => {
  const group = getMultiSelectGroup(groupKey);
  if (group) {
    return (
      group.loadedValues.length > 0 &&
      group.loadedValues.every((value) => group.selectedValues.includes(value))
    );
  }
  return getBadgeCount(groupKey) > 0;
};

const isGroupIndeterminate = (groupKey: string): boolean => {
  const group = getMultiSelectGroup(groupKey);
  if (!group || group.loadedValues.length === 0) return false;

  const selectedCount = group.loadedValues.filter((value) =>
    group.selectedValues.includes(value)
  ).length;
  return selectedCount > 0 && selectedCount < group.loadedValues.length;
};

const isGroupSelectDisabled = (groupKey: string): boolean => {
  if (!isMultiSelectGroup(groupKey)) return true;

  const group = getMultiSelectGroup(groupKey);
  return !searchByGroup[groupKey].trim() && !group?.selectedValues.length;
};

const activeDisplayItems = computed<ActiveDisplayItem[]>(() => {
  const list: ActiveDisplayItem[] = [];

  draftFilters.assignmentNo.forEach((val) =>
    list.push({ groupKey: 'assignmentNo', value: val, label: val })
  );

  draftFilters.actionType.forEach((val) =>
    list.push({ groupKey: 'actionType', value: val, label: val })
  );

  draftFilters.employmentNo.forEach((val) =>
    list.push({ groupKey: 'employmentNo', value: val, label: val })
  );

  if (draftFilters.letterNumber.trim()) {
    list.push({
      groupKey: 'letterNumber',
      value: draftFilters.letterNumber.trim(),
      label: draftFilters.letterNumber.trim(),
    });
  }

  if (draftFilters.startDateFrom) {
    list.push({
      groupKey: 'startDate',
      value: 'from',
      label: `Start From: ${formatDisplayDate(draftFilters.startDateFrom)}`,
    });
  }

  if (draftFilters.startDateTo) {
    list.push({
      groupKey: 'startDate',
      value: 'to',
      label: `Start To: ${formatDisplayDate(draftFilters.startDateTo)}`,
    });
  }

  if (draftFilters.endDateFrom) {
    list.push({
      groupKey: 'endDate',
      value: 'from',
      label: `End From: ${formatDisplayDate(draftFilters.endDateFrom)}`,
    });
  }

  if (draftFilters.endDateTo) {
    list.push({
      groupKey: 'endDate',
      value: 'to',
      label: `End To: ${formatDisplayDate(draftFilters.endDateTo)}`,
    });
  }

  return list;
});

const removeActiveItem = (groupKey: string, value: string | number) => {
  if (groupKey === 'letterNumber') {
    draftFilters.letterNumber = '';
    return;
  }

  if (groupKey === 'startDate') {
    if (value === 'from') draftFilters.startDateFrom = null;
    if (value === 'to') draftFilters.startDateTo = null;
    return;
  }

  if (groupKey === 'endDate') {
    if (value === 'from') draftFilters.endDateFrom = null;
    if (value === 'to') draftFilters.endDateTo = null;
    return;
  }

  const group = getMultiSelectGroup(groupKey);
  if (group) {
    group.setSelectedValues(
      group.selectedValues.filter((selectedValue) => selectedValue !== value)
    );
  }
};

const handleToggleGroupSelect = (groupKey: string, isChecked: boolean) => {
  if (!isMultiSelectGroup(groupKey)) return;

  const group = getMultiSelectGroup(groupKey);
  if (!group) return;

  if (!isChecked) {
    group.setSelectedValues([]);
    return;
  }

  if (searchByGroup[groupKey].trim()) {
    group.setSelectedValues([...loadedValuesByGroup[groupKey]]);
  }
};

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    assignmentNo: [...draftFilters.assignmentNo],
    actionType: [...draftFilters.actionType],
    employmentNo: [...draftFilters.employmentNo],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
