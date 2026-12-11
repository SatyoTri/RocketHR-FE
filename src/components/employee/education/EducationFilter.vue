<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    default-expanded="educationCode"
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
    <template #group-educationCode="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.educationCode"
        :url="optionsUrl"
        label-key="educationCode"
        value-key="educationCode"
        search-placeholder="Search education numbers..."
        :active="active"
        @loaded-values="loadedValuesByGroup.educationCode = $event"
        @search-change="searchByGroup.educationCode = $event"
      />
    </template>

    <template #group-fullName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.fullName"
        :url="optionsUrl"
        label-key="fullName"
        value-key="fullName"
        search-placeholder="Search employee names..."
        :active="active"
        @loaded-values="loadedValuesByGroup.fullName = $event"
        @search-change="searchByGroup.fullName = $event"
      />
    </template>

    <template #group-employmentName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.employmentName"
        url="/api/hcadmin/employments"
        :label-key="formatEmploymentLabel"
        value-key="name"
        sort-by="name"
        search-placeholder="Search employee no..."
        :active="active"
        @loaded-values="loadedValuesByGroup.employmentName = $event"
        @search-change="searchByGroup.employmentName = $event"
      />
    </template>

    <template #group-faculty="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.faculty"
        :url="optionsUrl"
        label-key="faculty"
        value-key="faculty"
        search-placeholder="Search faculties..."
        :active="active"
        @loaded-values="loadedValuesByGroup.faculty = $event"
        @search-change="searchByGroup.faculty = $event"
      />
    </template>

    <template #group-major="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.major"
        :url="optionsUrl"
        label-key="major"
        value-key="major"
        search-placeholder="Search majors..."
        :active="active"
        @loaded-values="loadedValuesByGroup.major = $event"
        @search-change="searchByGroup.major = $event"
      />
    </template>
  </FilterPopoverLayout>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import PaginatedCheckboxList from '@/components/~global/PaginatedCheckboxList.vue';
import FilterPopoverLayout, {
  type ActiveDisplayItem,
} from '@/components/~global/FilterPopoverLayout.vue';

export interface EducationFilterValues {
  educationCode: string[];
  fullName: string[];
  employmentName: string[];
  faculty: string[];
  major: string[];
}

const props = defineProps<{
  open: boolean;
  filters: EducationFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: EducationFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'educationCode', label: 'Education No' },
  { key: 'fullName', label: 'Full Name' },
  { key: 'employmentName', label: 'Employee No' },
  { key: 'faculty', label: 'Faculty' },
  { key: 'major', label: 'Major' },
];

const filterKeys = [
  'educationCode',
  'fullName',
  'employmentName',
  'faculty',
  'major',
] as const;
type EducationFilterKey = (typeof filterKeys)[number];

const emptyFilters = (): EducationFilterValues => ({
  educationCode: [],
  fullName: [],
  employmentName: [],
  faculty: [],
  major: [],
});

const draftFilters = reactive<EducationFilterValues>(emptyFilters());
const employmentLabelMap = reactive<Record<string, string>>({});

const formatEmploymentLabel = (option: Record<string, unknown>): string => {
  const empNo = String(option.name ?? '');
  const employee = option.employee as { name?: string } | null | undefined;
  const fullLabel = employee?.name ? `${empNo} - ${employee.name}` : empNo;
  if (empNo) {
    employmentLabelMap[empNo] = fullLabel;
  }
  return fullLabel;
};

const optionsUrl = computed(() =>
  props.employeeId
    ? `/api/hcadmin/educations/employee/${props.employeeId}`
    : '/api/hcadmin/educations'
);
const loadedValuesByGroup = reactive<Record<EducationFilterKey, string[]>>({
  educationCode: [],
  fullName: [],
  employmentName: [],
  faculty: [],
  major: [],
});
const searchByGroup = reactive<Record<EducationFilterKey, string>>({
  educationCode: '',
  fullName: '',
  employmentName: '',
  faculty: '',
  major: '',
});
const { notify } = useNotify();

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return;

    Object.assign(draftFilters, {
      educationCode: [...(props.filters.educationCode ?? [])],
      fullName: [...(props.filters.fullName ?? [])],
      employmentName: [...(props.filters.employmentName ?? [])],
      faculty: [...(props.filters.faculty ?? [])],
      major: [...(props.filters.major ?? [])],
    });
  }
);

const getSelectedValues = (key: EducationFilterKey) => draftFilters[key];

const setSelectedValues = (key: EducationFilterKey, values: string[]) => {
  draftFilters[key] = values;
};

const isEducationFilterKey = (key: string): key is EducationFilterKey =>
  filterKeys.some((filterKey) => filterKey === key);

const getBadgeCount = (groupKey: string): number =>
  isEducationFilterKey(groupKey) ? getSelectedValues(groupKey).length : 0;

const isGroupChecked = (groupKey: string): boolean => {
  if (!isEducationFilterKey(groupKey)) return false;
  const selectedValues = getSelectedValues(groupKey);
  const loadedValues = loadedValuesByGroup[groupKey];
  return (
    loadedValues.length > 0 &&
    loadedValues.every((value) => selectedValues.includes(value))
  );
};

const isGroupIndeterminate = (groupKey: string): boolean => {
  if (!isEducationFilterKey(groupKey)) return false;
  const selectedValues = getSelectedValues(groupKey);
  const selectedCount = loadedValuesByGroup[groupKey].filter((value) =>
    selectedValues.includes(value)
  ).length;
  return (
    selectedCount > 0 &&
    selectedCount < loadedValuesByGroup[groupKey].length
  );
};

const isGroupSelectDisabled = (groupKey: string): boolean =>
  !isEducationFilterKey(groupKey) ||
  (!searchByGroup[groupKey].trim() && getSelectedValues(groupKey).length === 0);

const activeDisplayItems = computed<ActiveDisplayItem[]>(() =>
  filterKeys.flatMap((groupKey) =>
    getSelectedValues(groupKey).map((value) => ({
      groupKey,
      value,
      label:
        groupKey === 'employmentName'
          ? employmentLabelMap[value] || value
          : value,
    }))
  )
);

const removeActiveItem = (groupKey: string, value: string | number) => {
  if (!isEducationFilterKey(groupKey)) return;
  setSelectedValues(
    groupKey,
    getSelectedValues(groupKey).filter(
      (selectedValue) => selectedValue !== value
    )
  );
};

interface EducationFilterOption {
  educationCode?: string | null;
  fullName?: string | null;
  employmentName?: string | null;
  faculty?: string | null;
  major?: string | null;
}

const handleToggleGroupSelect = async (
  groupKey: string,
  isChecked: boolean
) => {
  if (!isEducationFilterKey(groupKey)) return;
  if (!isChecked) {
    setSelectedValues(groupKey, []);
    return;
  }

  const search = searchByGroup[groupKey].trim();
  if (!search) return;

  const params: Record<string, string> = { search };
  if (props.employeeId) params.employeeId = props.employeeId;

  try {
    const response = await api.get<{ data: EducationFilterOption[] }>(
      '/api/hcadmin/educations/select-all',
      { params }
    );
    const values = response.data.flatMap((education) =>
      String(education[groupKey] ?? '')
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean)
    );
    setSelectedValues(groupKey, [...new Set(values)]);
  } catch (error) {
    console.error('Failed to select all education filter options', error);
    notify({
      type: 'error',
      message: 'Failed to select all options. Please try again.',
    });
  }
};

const applyFilters = () => {
  emit('apply', {
    educationCode: [...draftFilters.educationCode],
    fullName: [...draftFilters.fullName],
    employmentName: [...draftFilters.employmentName],
    faculty: [...draftFilters.faculty],
    major: [...draftFilters.major],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
