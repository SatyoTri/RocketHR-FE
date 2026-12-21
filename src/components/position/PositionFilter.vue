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
        <ToggleButton v-model="draftFilters.isActive" label="Active Data Only" />
      </div>
    </template>

    <template #group-name="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.name"
        url="/api/hcadmin/positions"
        :label-key="formatPositionLabel"
        sort-by="name"
        value-key="name"
        search-placeholder="Search position names..."
        :additional-params="activeStatusParams"
        :active="active"
        @loaded-values="loadedValuesByGroup.name = $event"
        @search-change="searchByGroup.name = $event"
      />
    </template>

    <template #group-organizationName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.organizationName"
        url="/api/hcadmin/organizations"
        :label-key="formatOrganizationLabel"
        sort-by="name"
        value-key="name"
        search-placeholder="Search organizations..."
        :active="active"
        @loaded-values="loadedValuesByGroup.organizationName = $event"
        @search-change="searchByGroup.organizationName = $event"
      />
    </template>

    <template #group-jobTitleName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.jobTitleName"
        url="/api/hcadmin/job-titles"
        label-key="name"
        value-key="name"
        search-placeholder="Search job titles..."
        :active="active"
        @loaded-values="loadedValuesByGroup.jobTitleName = $event"
        @search-change="searchByGroup.jobTitleName = $event"
      />
    </template>

    <template #group-positionLevelName="{ active }">
      <PaginatedCheckboxList
        v-model="draftFilters.positionLevelName"
        url="/api/hcadmin/slas"
        label-key="name"
        value-key="name"
        search-placeholder="Search position levels..."
        :active="active"
        @loaded-values="loadedValuesByGroup.positionLevelName = $event"
        @search-change="searchByGroup.positionLevelName = $event"
      />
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
import ToggleButton from '@/components/~global/ToggleButton.vue';
import {
  formatOrganizationLabel,
  formatPositionLabel,
} from '@/utils/dropdownLabelFormatter';

export interface PositionFilterValues {
  name: string[];
  organizationName: string[];
  jobTitleName: string[];
  positionLevelName: string[];
  isActive: boolean;
  startDateFrom: number | null;
  startDateTo: number | null;
  endDateFrom: number | null;
  endDateTo: number | null;
}

const props = defineProps<{
  open: boolean;
  filters: PositionFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: PositionFilterValues];
  clear: [];
}>();

const filterGroups = [
  { key: 'name', label: 'Position Name' },
  { key: 'organizationName', label: 'Organization' },
  { key: 'jobTitleName', label: 'Job Title' },
  { key: 'positionLevelName', label: 'Position Level' },
  { key: 'startDate', label: 'Start Date' },
  { key: 'endDate', label: 'End Date' },
];

const emptyFilters = (): PositionFilterValues => ({
  name: [],
  organizationName: [],
  jobTitleName: [],
  positionLevelName: [],
  isActive: false,
  startDateFrom: null,
  startDateTo: null,
  endDateFrom: null,
  endDateTo: null,
});

const draftFilters = reactive<PositionFilterValues>(emptyFilters());

const activeStatusParams = computed<Record<string, string>>(() => {
  const params: Record<string, string> = {};
  if (draftFilters.isActive) params.isActive = 'true';
  return params;
});

const loadedValuesByGroup = reactive({
  name: [] as string[],
  organizationName: [] as string[],
  jobTitleName: [] as string[],
  positionLevelName: [] as string[],
});

const searchByGroup = reactive({
  name: '',
  organizationName: '',
  jobTitleName: '',
  positionLevelName: '',
});

type MultiSelectGroup = keyof typeof loadedValuesByGroup;

const multiSelectLabels: Record<MultiSelectGroup, string> = {
  name: 'Position',
  organizationName: 'Organization',
  jobTitleName: 'Job Title',
  positionLevelName: 'Position Level',
};

const isMultiSelectGroup = (key: string): key is MultiSelectGroup =>
  key in loadedValuesByGroup;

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
        name: [...(props.filters.name || [])],
        organizationName: [...(props.filters.organizationName || [])],
        jobTitleName: [...(props.filters.jobTitleName || [])],
        positionLevelName: [...(props.filters.positionLevelName || [])],
        isActive: props.filters.isActive ?? false,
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

  if (draftFilters.isActive) {
    list.push({ groupKey: 'status', value: 'active', label: 'Active Only' });
  }

  (Object.keys(multiSelectLabels) as MultiSelectGroup[]).forEach((key) => {
    draftFilters[key].forEach((val) =>
      list.push({
        groupKey: key,
        value: val,
        label: `${multiSelectLabels[key]}: ${val}`,
      })
    );
  });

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
  if (groupKey === 'status') {
    draftFilters.isActive = false;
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
    name: [...draftFilters.name],
    organizationName: [...draftFilters.organizationName],
    jobTitleName: [...draftFilters.jobTitleName],
    positionLevelName: [...draftFilters.positionLevelName],
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>

