<template>
  <FilterPopoverLayout
    :open="open"
    :groups="filterGroups"
    :default-expanded="fields[0]?.key"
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
    <template
      v-for="field in fields"
      :key="field.key"
      #[`group-${field.key}`]="{ active }"
    >
      <PaginatedCheckboxList
        v-model="draftFilters[field.key]"
        :url="field.url"
        :options="field.options"
        :label-key="field.optionLabel ?? field.optionLabelKey ?? field.key"
        :value-key="field.optionValueKey ?? field.key"
        :sort-by="field.sortBy"
        :search-placeholder="field.searchPlaceholder ?? `Search ${field.label.toLowerCase()}...`"
        :active="active"
        @loaded-values="loadedValuesByGroup[field.key] = $event"
        @search-change="searchByGroup[field.key] = $event"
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

export interface ColumnFilterOption {
  label: string;
  value: string;
  [key: string]: unknown;
}

export interface ColumnFilterField {
  key: string;
  label: string;
  url?: string;
  options?: ColumnFilterOption[];
  optionLabel?: (option: Record<string, unknown>) => string;
  optionLabelKey?: string;
  optionValueKey?: string;
  sortBy?: string;
  searchPlaceholder?: string;
}

export type ColumnFilterValues = Record<string, string[]>;

const props = defineProps<{
  open: boolean;
  filters: ColumnFilterValues;
  fields: ColumnFilterField[];
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: ColumnFilterValues];
  clear: [];
}>();

const filterGroups = computed(() =>
  props.fields.map(({ key, label }) => ({ key, label }))
);
const draftFilters = reactive<ColumnFilterValues>({});
const loadedValuesByGroup = reactive<Record<string, string[]>>({});
const searchByGroup = reactive<Record<string, string>>({});

const initializeGroups = () => {
  props.fields.forEach(({ key }) => {
    if (!draftFilters[key]) draftFilters[key] = [];
    if (!loadedValuesByGroup[key]) loadedValuesByGroup[key] = [];
    if (!searchByGroup[key]) searchByGroup[key] = '';
  });
};

initializeGroups();

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return;
    initializeGroups();
    props.fields.forEach(({ key }) => {
      draftFilters[key] = [...(props.filters[key] ?? [])];
    });
  }
);

const getBadgeCount = (groupKey: string) =>
  draftFilters[groupKey]?.length ?? 0;

const isGroupChecked = (groupKey: string) => {
  const loadedValues = loadedValuesByGroup[groupKey] ?? [];
  const selectedValues = draftFilters[groupKey] ?? [];
  return (
    loadedValues.length > 0 &&
    loadedValues.every((value) => selectedValues.includes(value))
  );
};

const isGroupIndeterminate = (groupKey: string) => {
  const loadedValues = loadedValuesByGroup[groupKey] ?? [];
  const selectedValues = draftFilters[groupKey] ?? [];
  const selectedCount = loadedValues.filter((value) =>
    selectedValues.includes(value)
  ).length;
  return selectedCount > 0 && selectedCount < loadedValues.length;
};

const isGroupSelectDisabled = (groupKey: string) => {
  const field = props.fields.find((item) => item.key === groupKey);
  return Boolean(
    field?.url &&
      !(searchByGroup[groupKey] ?? '').trim() &&
      (draftFilters[groupKey]?.length ?? 0) === 0
  );
};

const activeDisplayItems = computed<ActiveDisplayItem[]>(() =>
  props.fields.flatMap((field) =>
    (draftFilters[field.key] ?? []).map((value) => {
      const option = field.options?.find((item) => item.value === value);
      return {
        groupKey: field.key,
        value,
        label: `${field.label}: ${option?.label ?? value}`,
      };
    })
  )
);

const removeActiveItem = (groupKey: string, value: string | number) => {
  draftFilters[groupKey] = (draftFilters[groupKey] ?? []).filter(
    (selectedValue) => selectedValue !== value
  );
};

const handleToggleGroupSelect = (
  groupKey: string,
  isChecked: boolean
) => {
  const field = props.fields.find((item) => item.key === groupKey);
  if (!isChecked) {
    draftFilters[groupKey] = [];
  } else if (!field?.url || (searchByGroup[groupKey] ?? '').trim()) {
    draftFilters[groupKey] = [...(loadedValuesByGroup[groupKey] ?? [])];
  }
};

const applyFilters = () => {
  emit(
    'apply',
    Object.fromEntries(
      props.fields.map(({ key }) => [key, [...(draftFilters[key] ?? [])]])
    )
  );
};

const clearFilters = () => {
  props.fields.forEach(({ key }) => {
    draftFilters[key] = [];
  });
  emit('clear');
};
</script>
