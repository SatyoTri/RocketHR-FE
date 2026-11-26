<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="name"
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
    <template #group-name="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.name"
        url="/api/hcadmin/interfaces"
        label-key="name"
        value-key="name"
        search-placeholder="Search interface names..."
        :additional-params="baseInterfaceParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.name = $event"
        @search-change="searchByGroup.name = $event"
      />
    </template>

    <template v-if="!hideEmployeeNo" #group-employeeNo="{ active }">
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

    <template #group-payrollPeriodId="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.payrollPeriodId"
        url="/api/hcadmin/payroll-periods"
        label-key="name"
        value-key="name"
        search-placeholder="Search payroll periods..."
        :active="active"
        @loaded-values="loadedValuesByGroup.payrollPeriodId = $event"
        @search-change="searchByGroup.payrollPeriodId = $event"
      />
    </template>

    <template #group-packageHeaderId="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.packageHeaderId"
        url="/api/hcadmin/package-headers"
        label-key="name"
        value-key="name"
        search-placeholder="Search package headers..."
        :active="active"
        @loaded-values="loadedValuesByGroup.packageHeaderId = $event"
        @search-change="searchByGroup.packageHeaderId = $event"
      />
    </template>

    <template #group-totalWorkMonth>
      <div class="field">
        <label class="label is-small">Total Work Month</label>
        <div class="control">
          <input
            v-model.number="draftFilters.totalWorkMonth"
            class="input is-small"
            type="number"
            placeholder="Enter total work month..."
          />
        </div>
      </div>
    </template>

    <template #group-totalNoWorkAttendBefore>
      <div class="field">
        <label class="label is-small">Total No Work Attend Before</label>
        <div class="control">
          <input
            v-model.number="draftFilters.totalNoWorkAttendBefore"
            class="input is-small"
            type="number"
            placeholder="Enter total no work attend before..."
          />
        </div>
      </div>
    </template>

    <template #group-totalOvertimeIndex>
      <div class="field">
        <label class="label is-small">Total Overtime Index</label>
        <div class="control">
          <input
            v-model.number="draftFilters.totalOvertimeIndex"
            class="input is-small"
            type="number"
            placeholder="Enter total overtime index..."
          />
        </div>
      </div>
    </template>
  </FilterPopoverLayout>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue';
import PaginatedCheckboxList from '@/components/~global/PaginatedCheckboxList.vue';
import FilterPopoverLayout, {
  type ActiveDisplayItem,
} from '@/components/~global/FilterPopoverLayout.vue';

export interface InterfaceFilterValues {
  name: string[];
  employeeNo: string[];
  payrollPeriodId: string[];
  packageHeaderId: string[];
  totalWorkMonth: number | null;
  totalNoWorkAttendBefore: number | null;
  totalOvertimeIndex: number | null;
}

const props = defineProps<{
  open: boolean;
  filters: InterfaceFilterValues;
  employmentId?: string;
  hideEmployeeNo?: boolean;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: InterfaceFilterValues];
  clear: [];
}>();

const filterGroups = computed(() => [
  { key: 'name', label: 'Name' },
  ...(!props.hideEmployeeNo
    ? [{ key: 'employeeNo', label: 'Employee No' }]
    : []),
  { key: 'payrollPeriodId', label: 'Payroll Name' },
  { key: 'packageHeaderId', label: 'Package Header' },
  { key: 'totalWorkMonth', label: 'Total Work Month' },
  { key: 'totalNoWorkAttendBefore', label: 'Total No Work Attend Before' },
  { key: 'totalOvertimeIndex', label: 'Total Overtime Index' },
]);

const emptyFilters = (): InterfaceFilterValues => ({
  name: [],
  employeeNo: [],
  payrollPeriodId: [],
  packageHeaderId: [],
  totalWorkMonth: null,
  totalNoWorkAttendBefore: null,
  totalOvertimeIndex: null,
});

const draftFilters = reactive<InterfaceFilterValues>(emptyFilters());

const baseInterfaceParams = computed<Record<string, string>>(() => {
  const params: Record<string, string> = {};
  if (props.employmentId) {
    params.employmentId = props.employmentId;
  }
  return params;
});

const loadedValuesByGroup = reactive({
  name: [] as string[],
  employeeNo: [] as string[],
  payrollPeriodId: [] as string[],
  packageHeaderId: [] as string[],
});

const searchByGroup = reactive({
  name: '',
  employeeNo: '',
  payrollPeriodId: '',
  packageHeaderId: '',
});

type MultiSelectGroup = keyof typeof loadedValuesByGroup;

const isMultiSelectGroup = (key: string): key is MultiSelectGroup =>
  key === 'name' ||
  key === 'employeeNo' ||
  key === 'payrollPeriodId' ||
  key === 'packageHeaderId';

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

const normalizeNumber = (
  val: number | string | null | undefined
): number | null => {
  if (
    val === null ||
    val === undefined ||
    val === '' ||
    Number.isNaN(Number(val))
  ) {
    return null;
  }
  return Number(val);
};

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        name: [...(props.filters.name || [])],
        employeeNo: [...(props.filters.employeeNo || [])],
        payrollPeriodId: [...(props.filters.payrollPeriodId || [])],
        packageHeaderId: [...(props.filters.packageHeaderId || [])],
        totalWorkMonth: props.filters.totalWorkMonth ?? null,
        totalNoWorkAttendBefore: props.filters.totalNoWorkAttendBefore ?? null,
        totalOvertimeIndex: props.filters.totalOvertimeIndex ?? null,
      });
    }
  }
);

const getBadgeCount = (groupKey: string): number => {
  const group = getMultiSelectGroup(groupKey);
  if (group) return group.selectedValues.length;

  if (groupKey === 'totalWorkMonth') {
    return normalizeNumber(draftFilters.totalWorkMonth) !== null ? 1 : 0;
  }
  if (groupKey === 'totalNoWorkAttendBefore') {
    return normalizeNumber(draftFilters.totalNoWorkAttendBefore) !== null
      ? 1
      : 0;
  }
  if (groupKey === 'totalOvertimeIndex') {
    return normalizeNumber(draftFilters.totalOvertimeIndex) !== null ? 1 : 0;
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

  draftFilters.name.forEach((val) =>
    list.push({ groupKey: 'name', value: val, label: val })
  );

  draftFilters.employeeNo.forEach((val) =>
    list.push({ groupKey: 'employeeNo', value: val, label: val })
  );

  draftFilters.payrollPeriodId.forEach((val) =>
    list.push({ groupKey: 'payrollPeriodId', value: val, label: val })
  );

  draftFilters.packageHeaderId.forEach((val) =>
    list.push({ groupKey: 'packageHeaderId', value: val, label: val })
  );

  const workMonth = normalizeNumber(draftFilters.totalWorkMonth);
  if (workMonth !== null) {
    list.push({
      groupKey: 'totalWorkMonth',
      value: workMonth,
      label: `Total Work Month: ${workMonth}`,
    });
  }

  const noWorkAttend = normalizeNumber(draftFilters.totalNoWorkAttendBefore);
  if (noWorkAttend !== null) {
    list.push({
      groupKey: 'totalNoWorkAttendBefore',
      value: noWorkAttend,
      label: `No Work Attend Before: ${noWorkAttend}`,
    });
  }

  const overtimeIndex = normalizeNumber(draftFilters.totalOvertimeIndex);
  if (overtimeIndex !== null) {
    list.push({
      groupKey: 'totalOvertimeIndex',
      value: overtimeIndex,
      label: `Total Overtime Index: ${overtimeIndex}`,
    });
  }

  return list;
});

const removeActiveItem = (groupKey: string, value: string | number) => {
  if (groupKey === 'totalWorkMonth') {
    draftFilters.totalWorkMonth = null;
    return;
  }

  if (groupKey === 'totalNoWorkAttendBefore') {
    draftFilters.totalNoWorkAttendBefore = null;
    return;
  }

  if (groupKey === 'totalOvertimeIndex') {
    draftFilters.totalOvertimeIndex = null;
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
    name: [...draftFilters.name],
    employeeNo: [...draftFilters.employeeNo],
    payrollPeriodId: [...draftFilters.payrollPeriodId],
    packageHeaderId: [...draftFilters.packageHeaderId],
    totalWorkMonth: normalizeNumber(draftFilters.totalWorkMonth),
    totalNoWorkAttendBefore: normalizeNumber(
      draftFilters.totalNoWorkAttendBefore
    ),
    totalOvertimeIndex: normalizeNumber(draftFilters.totalOvertimeIndex),
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
