<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="requestNo"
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
    <template #group-requestNo="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.requestNo"
        url="/api/hcadmin/assignment-requests"
        label-key="requestNo"
        value-key="requestNo"
        search-placeholder="Search request numbers..."
        :additional-params="baseRequestParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.requestNo = $event"
        @search-change="searchByGroup.requestNo = $event"
      />
    </template>

    <template v-if="!hideEmployeeFilters" #group-employeeNo="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employeeNo"
        url="/api/hcadmin/employments"
        :label-key="
          (item: any) =>
            item.employee?.name
              ? `${item.name} - ${item.employee.name}`
              : item.name
        "
        value-key="name"
        search-placeholder="Search employee numbers..."
        :active="active"
        @loaded-values="loadedValuesByGroup.employeeNo = $event"
        @search-change="searchByGroup.employeeNo = $event"
      />
    </template>

    <template v-if="!hideEmployeeFilters" #group-employeeName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employeeName"
        url="/api/hcadmin/employees"
        label-key="name"
        value-key="name"
        search-placeholder="Search employee names..."
        :active="active"
        @loaded-values="loadedValuesByGroup.employeeName = $event"
        @search-change="searchByGroup.employeeName = $event"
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

    <template #group-actionRequest="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.actionRequest"
        :options="transactionTypeOptions"
        label-key="label"
        value-key="value"
        search-placeholder="Search transaction types..."
        :active="active"
        @loaded-values="loadedValuesByGroup.actionRequest = $event"
        @search-change="searchByGroup.actionRequest = $event"
      />
    </template>

    <template #group-requestDate>
      <div class="columns is-multiline is-mobile is-variable is-1">
        <DatePicker
          v-model="draftFilters.requestDateFrom"
          label="From"
          column-class="is-6"
        />
        <DatePicker
          v-model="draftFilters.requestDateTo"
          label="To"
          column-class="is-6"
        />
      </div>
    </template>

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
  </FilterPopoverLayout>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import PaginatedCheckboxList from '@/components/~global/PaginatedCheckboxList.vue';
import FilterPopoverLayout, {
  type ActiveDisplayItem,
} from '@/components/~global/FilterPopoverLayout.vue';
import { ActionRequest, AssignmentActionType } from '../assignment';

export interface AssignmentRequestFilterValues {
  requestNo: string[];
  employeeNo: string[];
  employeeName: string[];
  letterNumber: string;
  actionRequest: string[];
  requestDateFrom: number | null;
  requestDateTo: number | null;
  startDateFrom: number | null;
  startDateTo: number | null;
}

const props = defineProps<{
  open: boolean;
  filters: AssignmentRequestFilterValues;
  employmentId?: string;
  hideEmployeeFilters?: boolean;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: AssignmentRequestFilterValues];
  clear: [];
}>();

const filterGroups = computed(() => [
  { key: 'requestNo', label: 'Request No' },
  ...(!props.hideEmployeeFilters
    ? [
        { key: 'employeeNo', label: 'Employee No' },
        { key: 'employeeName', label: 'Employee Name' },
      ]
    : []),
  { key: 'letterNumber', label: 'Letter No' },
  { key: 'actionRequest', label: 'Transaction Type' },
  { key: 'requestDate', label: 'Request Date' },
  { key: 'startDate', label: 'Start Date' },
]);

const emptyFilters = (): AssignmentRequestFilterValues => ({
  requestNo: [],
  employeeNo: [],
  employeeName: [],
  letterNumber: '',
  actionRequest: [],
  requestDateFrom: null,
  requestDateTo: null,
  startDateFrom: null,
  startDateTo: null,
});

const draftFilters = reactive<AssignmentRequestFilterValues>(emptyFilters());

const baseRequestParams = computed<Record<string, string>>(() => {
  const params: Record<string, string> = {};
  if (props.employmentId) {
    params.employmentIds = props.employmentId;
  }
  return params;
});

const loadedValuesByGroup = reactive({
  requestNo: [] as string[],
  employeeNo: [] as string[],
  employeeName: [] as string[],
  actionRequest: [] as string[],
});

const searchByGroup = reactive({
  requestNo: '',
  employeeNo: '',
  employeeName: '',
  actionRequest: '',
});

type MultiSelectGroup = keyof typeof loadedValuesByGroup;

const isMultiSelectGroup = (key: string): key is MultiSelectGroup =>
  key === 'requestNo' ||
  key === 'employeeNo' ||
  key === 'employeeName' ||
  key === 'actionRequest';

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

const transactionTypeOptions = Object.values(ActionRequest).map((value) => ({
  label: value,
  value,
}));

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        requestNo: [...(props.filters.requestNo || [])],
        employeeNo: [...(props.filters.employeeNo || [])],
        employeeName: [...(props.filters.employeeName || [])],
        letterNumber: props.filters.letterNumber || '',
        actionRequest: [...(props.filters.actionRequest || [])],
        requestDateFrom: props.filters.requestDateFrom ?? null,
        requestDateTo: props.filters.requestDateTo ?? null,
        startDateFrom: props.filters.startDateFrom ?? null,
        startDateTo: props.filters.startDateTo ?? null,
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
  if (groupKey === 'requestDate') {
    return (
      (draftFilters.requestDateFrom ? 1 : 0) +
      (draftFilters.requestDateTo ? 1 : 0)
    );
  }
  if (groupKey === 'startDate') {
    return (
      (draftFilters.startDateFrom ? 1 : 0) + (draftFilters.startDateTo ? 1 : 0)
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

  draftFilters.requestNo.forEach((val) =>
    list.push({ groupKey: 'requestNo', value: val, label: val })
  );

  draftFilters.employeeNo.forEach((val) =>
    list.push({ groupKey: 'employeeNo', value: val, label: val })
  );

  draftFilters.employeeName.forEach((val) =>
    list.push({ groupKey: 'employeeName', value: val, label: val })
  );

  if (draftFilters.letterNumber.trim()) {
    list.push({
      groupKey: 'letterNumber',
      value: draftFilters.letterNumber.trim(),
      label: draftFilters.letterNumber.trim(),
    });
  }

  draftFilters.actionRequest.forEach((val) =>
    list.push({ groupKey: 'actionRequest', value: val, label: val })
  );

  if (draftFilters.requestDateFrom) {
    list.push({
      groupKey: 'requestDate',
      value: 'from',
      label: `Request From: ${formatDisplayDate(draftFilters.requestDateFrom)}`,
    });
  }

  if (draftFilters.requestDateTo) {
    list.push({
      groupKey: 'requestDate',
      value: 'to',
      label: `Request To: ${formatDisplayDate(draftFilters.requestDateTo)}`,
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

  return list;
});

const removeActiveItem = (groupKey: string, value: string | number) => {
  if (groupKey === 'letterNumber') {
    draftFilters.letterNumber = '';
    return;
  }

  if (groupKey === 'requestDate') {
    if (value === 'from') draftFilters.requestDateFrom = null;
    if (value === 'to') draftFilters.requestDateTo = null;
    return;
  }

  if (groupKey === 'startDate') {
    if (value === 'from') draftFilters.startDateFrom = null;
    if (value === 'to') draftFilters.startDateTo = null;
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
    requestNo: [...draftFilters.requestNo],
    employeeNo: [...draftFilters.employeeNo],
    employeeName: [...draftFilters.employeeName],
    actionRequest: [...draftFilters.actionRequest],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
