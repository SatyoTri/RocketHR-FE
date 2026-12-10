<!-- EmployeeFilterPopover.vue -->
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
    <template #top-control>
      <div class="ml-2 flex items-center justify-between w-full">
        <ToggleButton
          v-model="draftFilters.employeeStatus"
          label="Active Data Only"
        />
      </div>
    </template>
    <template #group-name="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.name"
        url="/api/hcadmin/employees"
        label-key="name"
        value-key="name"
        search-placeholder="Search employee names..."
        :additional-params="employeeStatusParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.name = $event"
        @search-change="searchByGroup.name = $event"
      />
    </template>

    <template #group-employmentName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employeeNo"
        url="/api/hcadmin/employments"
        :label-key="formatEmploymentLabel"
        value-key="name"
        sort-by="name"
        search-placeholder="Search employment numbers..."
        :additional-params="employmentActiveParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.employmentName = $event"
        @search-change="searchByGroup.employmentName = $event"
      />
    </template>

    <template #group-email="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.email"
        url="/api/hcadmin/employees"
        label-key="email"
        searchParamKey="mail"
        value-key="email"
        search-placeholder="Search employee emails..."
        :additional-params="employeeStatusParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.email = $event"
        @search-change="searchByGroup.email = $event"
      />
    </template>

    <template #group-gender="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.gender"
        :options="genderOptions"
        label-key="label"
        value-key="value"
        search-placeholder="Search gender..."
        :additional-params="employeeStatusParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.gender = $event"
        @search-change="searchByGroup.gender = $event"
      />
    </template>

    <template #group-mobilePhone="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.mobilePhone"
        url="/api/hcadmin/employees"
        label-key="mobilePhone"
        value-key="mobilePhone"
        search-param-key="phone"
        search-placeholder="Search mobile phones..."
        :additional-params="employeeStatusParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.mobilePhone = $event"
        @search-change="searchByGroup.mobilePhone = $event"
      />
    </template>
  </FilterPopoverLayout>
</template>

<script setup lang="ts">
import { reactive, watch, computed } from 'vue';
import PaginatedCheckboxList from '@/components/~global/PaginatedCheckboxList.vue';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import FilterPopoverLayout, {
  type ActiveDisplayItem,
} from '@/components/~global/FilterPopoverLayout.vue';
import ToggleButton from '../~global/ToggleButton.vue';

export interface EmployeeFilterValues {
  name: string[];
  employeeNo: string[];
  email: string[];
  mobilePhone: string[];
  gender: string[];
  employeeStatus: boolean;
}

const props = defineProps<{
  open: boolean;
  filters: EmployeeFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: EmployeeFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'name', label: 'Full Name' },
  { key: 'employmentName', label: 'Employee No' },
  { key: 'gender', label: 'Gender' },
  { key: 'email', label: 'Email' },
  { key: 'mobilePhone', label: 'No. Handphone' },
];

const genderOptions = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
];

const emptyFilters = (): EmployeeFilterValues => ({
  name: [],
  employeeNo: [],
  email: [],
  mobilePhone: [],
  gender: [],
  employeeStatus: false,
});

const draftFilters = reactive<EmployeeFilterValues>(emptyFilters());
const employeeStatusParams = computed<Record<string, string>>(() => {
  const params: Record<string, string> = {};
  if (draftFilters.employeeStatus) params.employeeStatus = 'true';
  return params;
});

const employmentActiveParams = computed<Record<string, string>>(() => {
  const params: Record<string, string> = {};
  if (draftFilters.employeeStatus) params.isActive = 'true';
  return params;
});

const employmentLabelMap = reactive<Record<string, string>>({});

const formatEmploymentLabel = (opt: any): string => {
  const empNo = String(opt.name ?? '');
  const fullLabel = opt.employee?.name
    ? `${empNo} - ${opt.employee.name}`
    : empNo;

  // Simpan ke dalam map agar bisa dibaca oleh activeDisplayItems
  if (empNo) {
    employmentLabelMap[empNo] = fullLabel;
  }

  return fullLabel;
};

const loadedValuesByGroup = reactive({
  name: [] as string[],
  employmentName: [] as string[],
  email: [] as string[],
  mobilePhone: [] as string[],
  gender: [] as string[],
});
const searchByGroup = reactive({
  name: '',
  employmentName: '',
  email: '',
  mobilePhone: '',
  gender: '',
});
const { notify } = useNotify();

type MultiSelectGroup = keyof typeof loadedValuesByGroup;

interface EmployeeFilterOption {
  name?: string | null;
  employmentName?: string | null;
  email?: string | null;
  mobilePhone?: string | null;
}

const filterKeyByGroup: Record<
  MultiSelectGroup,
  'name' | 'employeeNo' | 'email' | 'gender' | 'mobilePhone'
> = {
  name: 'name',
  employmentName: 'employeeNo',
  email: 'email',
  mobilePhone: 'mobilePhone',
  gender: 'gender',
};

const isMultiSelectGroup = (key: string): key is MultiSelectGroup =>
  key === 'name' ||
  key === 'employmentName' ||
  key === 'email' ||
  key === 'mobilePhone' ||
  key === 'gender';

const getMultiSelectGroup = (key: string) => {
  if (!isMultiSelectGroup(key)) return undefined;

  const filterKey = filterKeyByGroup[key];
  return {
    loadedValues: loadedValuesByGroup[key],
    selectedValues: draftFilters[filterKey],
    setSelectedValues: (values: string[]) => {
      draftFilters[filterKey] = values;
    },
  };
};

// Sinkronisasi data awal saat popover dibuka
watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      Object.assign(draftFilters, {
        ...props.filters,
        name: [...props.filters.name],
        employeeNo: [...props.filters.employeeNo],
        email: [...props.filters.email],
        gender: [...props.filters.gender],
        mobilePhone: [...props.filters.mobilePhone],
        employeeStatus: props.filters.employeeStatus ?? false,
      });
    }
  }
);

const getBadgeCount = (groupKey: string): number => {
  const group = getMultiSelectGroup(groupKey);
  if (group) return group.selectedValues.length;
  if (groupKey === 'status') return draftFilters.employeeStatus ? 1 : 0;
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

  if (groupKey === 'status') return draftFilters.employeeStatus;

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
  if (!isMultiSelectGroup(groupKey)) return false;

  const group = getMultiSelectGroup(groupKey);
  return !searchByGroup[groupKey].trim() && !group?.selectedValues.length;
};

const activeDisplayItems = computed<ActiveDisplayItem[]>(() => {
  const list: ActiveDisplayItem[] = [];

  draftFilters.name.forEach((val) =>
    list.push({ groupKey: 'name', value: val, label: val })
  );
  draftFilters.employeeNo.forEach((val) =>
    list.push({
      groupKey: 'employmentName',
      value: val,
      label: employmentLabelMap[val] || val,
    })
  );
  draftFilters.email.forEach((val) =>
    list.push({ groupKey: 'email', value: val, label: val })
  );
  draftFilters.gender.forEach((val) =>
    list.push({ groupKey: 'gender', value: val, label: val })
  );
  draftFilters.mobilePhone.forEach((val) =>
    list.push({ groupKey: 'mobilePhone', value: val, label: val })
  );

  if (draftFilters.employeeStatus) {
    list.push({ groupKey: 'status', value: 'active', label: 'Active Only' });
  }

  return list;
});

const removeActiveItem = (groupKey: string, value: string | number) => {
  if (groupKey === 'status') {
    draftFilters.employeeStatus = false;
    return;
  }

  const group = getMultiSelectGroup(groupKey);
  if (group) {
    group.setSelectedValues(
      group.selectedValues.filter((selectedValue) => selectedValue !== value)
    );
  }
};

const handleToggleGroupSelect = async (
  groupKey: string,
  isChecked: boolean
) => {
  if (groupKey === 'status') {
    draftFilters.employeeStatus = isChecked;
    return;
  }

  if (!isMultiSelectGroup(groupKey)) return;

  const group = getMultiSelectGroup(groupKey);
  if (group) {
    if (!isChecked) {
      group.setSelectedValues([]);
      return;
    }

    if (!searchByGroup[groupKey].trim()) return;

    if (groupKey === 'gender') {
      group.setSelectedValues(loadedValuesByGroup.gender);
      return;
    }

    const searchParamKey =
      groupKey === 'email'
        ? 'mail'
        : groupKey === 'mobilePhone'
        ? 'phone'
        : 'search';
    const params = new URLSearchParams();
    const search = searchByGroup[groupKey].trim();
    if (search) params.set(searchParamKey, search);
    Object.entries(employeeStatusParams.value).forEach(([key, value]) => {
      params.set(key, value);
    });

    try {
      const response = await api.get<{ data: EmployeeFilterOption[] }>(
        '/api/hcadmin/employees/select-all',
        { params }
      );
      const valueKey =
        groupKey === 'employmentName' ? 'employmentName' : groupKey;
      const values = response.data.flatMap((employee) =>
        String(employee[valueKey] ?? '')
          .split(',')
          .map((value) => value.trim())
          .filter(Boolean)
      );
      group.setSelectedValues([...new Set(values)]);
    } catch (error) {
      console.error('Failed to select all employee filter options', error);
      notify({
        type: 'error',
        message: 'Failed to select all options. Please try again.',
      });
    }
  }
};

const applyFilters = () => {
  emit('apply', {
    ...draftFilters,
    name: [...draftFilters.name],
    employeeNo: [...draftFilters.employeeNo],
    email: [...draftFilters.email],
    gender: [...draftFilters.gender],
    mobilePhone: [...draftFilters.mobilePhone],
    employeeStatus: draftFilters.employeeStatus,
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
