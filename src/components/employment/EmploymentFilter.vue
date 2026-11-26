<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="employmentNo"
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
    <template #top-control>
      <div class="ml-2 flex items-center justify-between w-full">
        <ToggleButton
          v-model="draftFilters.isActive"
          label="Active Data Only"
        />
      </div>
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
        :additional-params="activeStatusParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.employmentNo = $event"
        @search-change="searchByGroup.employmentNo = $event"
      />
    </template>

    <template #group-employeeName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employeeName"
        url="/api/hcadmin/employees"
        label-key="name"
        value-key="name"
        search-placeholder="Search employee names..."
        :additional-params="activeStatusParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.employeeName = $event"
        @search-change="searchByGroup.employeeName = $event"
      />
    </template>

    <template #group-employeeStatus="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employeeStatus"
        :options="employeeStatusOptions"
        label-key="label"
        value-key="value"
        search-placeholder="Search employee status..."
        :active="active"
        @loaded-values="loadedValuesByGroup.employeeStatus = $event"
        @search-change="searchByGroup.employeeStatus = $event"
      />
    </template>

    <template #group-effectiveDate>
      <div class="columns is-multiline is-mobile is-variable is-1">
        <DatePicker
          v-model="draftFilters.effectiveDateFrom"
          label="From"
          column-class="is-6"
        />
        <DatePicker
          v-model="draftFilters.effectiveDateTo"
          label="To"
          column-class="is-6"
        />
      </div>
    </template>

    <template #group-terminationDate>
      <div class="columns is-multiline is-mobile is-variable is-1">
        <DatePicker
          v-model="draftFilters.terminationDateFrom"
          label="From"
          column-class="is-6"
        />
        <DatePicker
          v-model="draftFilters.terminationDateTo"
          label="To"
          column-class="is-6"
        />
      </div>
    </template>

    <template #group-contractEndDate>
      <div class="columns is-multiline is-mobile is-variable is-1">
        <DatePicker
          v-model="draftFilters.contractEndDateFrom"
          label="From"
          column-class="is-6"
        />
        <DatePicker
          v-model="draftFilters.contractEndDateTo"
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
import ToggleButton from '../~global/ToggleButton.vue';
import { EmployeeStatus } from './employment';

export interface EmploymentFilterValues {
  employmentNo: string[];
  employeeName: string[];
  employeeStatus: string[];
  isActive: boolean;
  effectiveDateFrom: number | null;
  effectiveDateTo: number | null;
  terminationDateFrom: number | null;
  terminationDateTo: number | null;
  contractEndDateFrom: number | null;
  contractEndDateTo: number | null;
}

const props = defineProps<{
  open: boolean;
  filters: EmploymentFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: EmploymentFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'employmentNo', label: 'Employment No' },
  { key: 'employeeName', label: 'Employee Name' },
  { key: 'employeeStatus', label: 'Employee Status' },
  { key: 'effectiveDate', label: 'Effective Date' },
  { key: 'terminationDate', label: 'Termination Date' },
  { key: 'contractEndDate', label: 'Contract End Date' },
];

const emptyFilters = (): EmploymentFilterValues => ({
  employmentNo: [],
  employeeName: [],
  employeeStatus: [],
  isActive: false,
  effectiveDateFrom: null,
  effectiveDateTo: null,
  terminationDateFrom: null,
  terminationDateTo: null,
  contractEndDateFrom: null,
  contractEndDateTo: null,
});

const draftFilters = reactive<EmploymentFilterValues>(emptyFilters());

const activeStatusParams = computed<Record<string, string>>(() => {
  const params: Record<string, string> = {};
  if (draftFilters.isActive) params.isActive = 'true';
  return params;
});

const loadedValuesByGroup = reactive({
  employmentNo: [] as string[],
  employeeName: [] as string[],
  employeeStatus: [] as string[],
});

const searchByGroup = reactive({
  employmentNo: '',
  employeeName: '',
  employeeStatus: '',
});

type MultiSelectGroup = keyof typeof loadedValuesByGroup;

const isMultiSelectGroup = (key: string): key is MultiSelectGroup =>
  key === 'employmentNo' || key === 'employeeName' || key === 'employeeStatus';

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

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        employmentNo: [...(props.filters.employmentNo || [])],
        employeeName: [...(props.filters.employeeName || [])],
        employeeStatus: [...(props.filters.employeeStatus || [])],
        isActive: props.filters.isActive ?? false,
        effectiveDateFrom: props.filters.effectiveDateFrom ?? null,
        effectiveDateTo: props.filters.effectiveDateTo ?? null,
        terminationDateFrom: props.filters.terminationDateFrom ?? null,
        terminationDateTo: props.filters.terminationDateTo ?? null,
        contractEndDateFrom: props.filters.contractEndDateFrom ?? null,
        contractEndDateTo: props.filters.contractEndDateTo ?? null,
      });
    }
  }
);

const employeeStatusOptions = Object.values(EmployeeStatus).map((value) => ({
  label: value,
  value,
}));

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

  if (groupKey === 'effectiveDate') {
    return (
      (draftFilters.effectiveDateFrom ? 1 : 0) +
      (draftFilters.effectiveDateTo ? 1 : 0)
    );
  }
  if (groupKey === 'terminationDate') {
    return (
      (draftFilters.terminationDateFrom ? 1 : 0) +
      (draftFilters.terminationDateTo ? 1 : 0)
    );
  }
  if (groupKey === 'contractEndDate') {
    return (
      (draftFilters.contractEndDateFrom ? 1 : 0) +
      (draftFilters.contractEndDateTo ? 1 : 0)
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

  if (draftFilters.isActive) {
    list.push({ groupKey: 'status', value: 'active', label: 'Active Only' });
  }

  draftFilters.employmentNo.forEach((val) =>
    list.push({ groupKey: 'employmentNo', value: val, label: val })
  );

  draftFilters.employeeName.forEach((val) =>
    list.push({ groupKey: 'employeeName', value: val, label: val })
  );

  draftFilters.employeeStatus.forEach((val) =>
    list.push({ groupKey: 'employeeStatus', value: val, label: val })
  );

  if (draftFilters.effectiveDateFrom) {
    list.push({
      groupKey: 'effectiveDate',
      value: 'from',
      label: `Effective From: ${formatDisplayDate(
        draftFilters.effectiveDateFrom
      )}`,
    });
  }

  if (draftFilters.effectiveDateTo) {
    list.push({
      groupKey: 'effectiveDate',
      value: 'to',
      label: `Effective To: ${formatDisplayDate(draftFilters.effectiveDateTo)}`,
    });
  }

  if (draftFilters.terminationDateFrom) {
    list.push({
      groupKey: 'terminationDate',
      value: 'from',
      label: `Termination From: ${formatDisplayDate(
        draftFilters.terminationDateFrom
      )}`,
    });
  }

  if (draftFilters.terminationDateTo) {
    list.push({
      groupKey: 'terminationDate',
      value: 'to',
      label: `Termination To: ${formatDisplayDate(
        draftFilters.terminationDateTo
      )}`,
    });
  }

  if (draftFilters.contractEndDateFrom) {
    list.push({
      groupKey: 'contractEndDate',
      value: 'from',
      label: `Contract End From: ${formatDisplayDate(
        draftFilters.contractEndDateFrom
      )}`,
    });
  }

  if (draftFilters.contractEndDateTo) {
    list.push({
      groupKey: 'contractEndDate',
      value: 'to',
      label: `Contract End To: ${formatDisplayDate(
        draftFilters.contractEndDateTo
      )}`,
    });
  }

  return list;
});

const removeActiveItem = (groupKey: string, value: string | number) => {
  if (groupKey === 'status') {
    draftFilters.isActive = false;
    return;
  }

  if (groupKey === 'effectiveDate') {
    if (value === 'from') draftFilters.effectiveDateFrom = null;
    if (value === 'to') draftFilters.effectiveDateTo = null;
    return;
  }

  if (groupKey === 'terminationDate') {
    if (value === 'from') draftFilters.terminationDateFrom = null;
    if (value === 'to') draftFilters.terminationDateTo = null;
    return;
  }

  if (groupKey === 'contractEndDate') {
    if (value === 'from') draftFilters.contractEndDateFrom = null;
    if (value === 'to') draftFilters.contractEndDateTo = null;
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
    employmentNo: [...draftFilters.employmentNo],
    employeeName: [...draftFilters.employeeName],
    employeeStatus: [...draftFilters.employeeStatus],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
