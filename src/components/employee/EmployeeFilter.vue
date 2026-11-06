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
    @close="emit('close')"
    @apply="applyFilters"
    @clear="clearFilters"
    @remove-active-item="removeActiveItem"
    @toggle-group-select="handleToggleGroupSelect"
  >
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
      />
    </template>

    <template #group-employmentName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employeeNo"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="name"
        sort-by="name"
        search-placeholder="Search employment numbers..."
        :additional-params="employeeStatusParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.employmentName = $event"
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
      />
    </template>

    <!-- GRUP BARU UNTUK TOGGLE STATUS -->
    <template #group-status="{ active }">
      <div v-show="active" class="p-4">
        <ToggleButton
          label="Data active only"
          v-model="draftFilters.employeeStatus"
        />
      </div>
    </template>
  </FilterPopoverLayout>
</template>

<script setup lang="ts">
import { reactive, watch, computed } from 'vue';
import PaginatedCheckboxList from '@/components/~global/PaginatedCheckboxList.vue';
// Pastikan path import untuk komponen toggle Anda sudah sesuai:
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
  employeeStatus: boolean; // <-- Tambahan untuk Toggle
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
  { key: 'status', label: 'Status' }, // <-- Tambahan Grup Status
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
  employeeStatus: false, // <-- State default
});

const draftFilters = reactive<EmployeeFilterValues>(emptyFilters());
const employeeStatusParams = computed<Record<string, string>>(() => {
  const params: Record<string, string> = {};
  if (draftFilters.employeeStatus) params.employeeStatus = 'true';
  return params;
});
const loadedValuesByGroup = reactive({
  name: [] as string[],
  employmentName: [] as string[],
  email: [] as string[],
  mobilePhone: [] as string[],
  gender: [] as string[],
});

type MultiSelectGroup = keyof typeof loadedValuesByGroup;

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
        employeeStatus: props.filters.employeeStatus ?? false, // <-- Sinkronisasi awal Toggle
      });
    }
  }
);

// Menghitung angka badge per kelompok
const getBadgeCount = (groupKey: string): number => {
  const group = getMultiSelectGroup(groupKey);
  if (group) return group.selectedValues.length;
  if (groupKey === 'status') return draftFilters.employeeStatus ? 1 : 0; // <-- Badge untuk status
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

  if (groupKey === 'status') return draftFilters.employeeStatus; // <-- Logika checked grup status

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

// Mengkomputasi daftar item aktif untuk ditampilkan di section Active atas
const activeDisplayItems = computed<ActiveDisplayItem[]>(() => {
  const list: ActiveDisplayItem[] = [];

  draftFilters.name.forEach((val) =>
    list.push({ groupKey: 'name', value: val, label: val })
  );
  draftFilters.employeeNo.forEach((val) =>
    list.push({ groupKey: 'employmentName', value: val, label: val })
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

  // Jika toggle aktif, tambahkan ke list filter aktif agar muncul sebagai chip yang bisa di-remove
  if (draftFilters.employeeStatus) {
    list.push({ groupKey: 'status', value: 'active', label: 'Active Only' });
  }

  return list;
});

// Menghapus item terpilih dari Section Active
const removeActiveItem = (groupKey: string, value: string | number) => {
  if (groupKey === 'status') {
    draftFilters.employeeStatus = false; // <-- Logika menghapus active item Toggle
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
  if (groupKey === 'status') {
    draftFilters.employeeStatus = isChecked; // <-- Handle toggle all jika diklik di header grup (opsional)
    return;
  }

  const group = getMultiSelectGroup(groupKey);
  if (group) {
    const selectedValues = new Set(group.selectedValues);
    group.loadedValues.forEach((value) => {
      if (isChecked) selectedValues.add(value);
      else selectedValues.delete(value);
    });
    group.setSelectedValues([...selectedValues]);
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
    employeeStatus: draftFilters.employeeStatus, // <-- Sertakan status toggle di Apply
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
