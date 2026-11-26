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
        url="/api/hcadmin/job-title-groups"
        label-key="name"
        value-key="name"
        search-placeholder="Search job title group names..."
        :active="active"
        @loaded-values="loadedValuesByGroup.name = $event"
        @search-change="searchByGroup.name = $event"
      />
    </template>
  </FilterPopoverLayout>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue';
import PaginatedCheckboxList from '@/components/~global/PaginatedCheckboxList.vue';
import FilterPopoverLayout, {
  type ActiveDisplayItem,
} from '@/components/~global/FilterPopoverLayout.vue';

export interface JobTitleGroupFilterValues {
  name: string[];
}

const props = defineProps<{
  open: boolean;
  filters: JobTitleGroupFilterValues;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: JobTitleGroupFilterValues];
  clear: [];
}>();

const filterGroups = [{ key: 'name', label: 'Name' }];

const emptyFilters = (): JobTitleGroupFilterValues => ({
  name: [],
});

const draftFilters = reactive<JobTitleGroupFilterValues>(emptyFilters());

const loadedValuesByGroup = reactive({
  name: [] as string[],
});

const searchByGroup = reactive({
  name: '',
});

type MultiSelectGroup = keyof typeof loadedValuesByGroup;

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
        name: [...(props.filters.name || [])],
      });
    }
  }
);

const getBadgeCount = (groupKey: string): number => {
  const group = getMultiSelectGroup(groupKey);
  if (group) return group.selectedValues.length;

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

  return list;
});

const removeActiveItem = (groupKey: string, value: string | number) => {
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
  });
};

const clearFilters = () => {
  Object.assign(draftFilters, emptyFilters());
  emit('clear');
};
</script>
