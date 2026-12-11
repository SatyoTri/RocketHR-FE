<template>
  <FilterPopoverLayout
    :open="open"
    :groups="groups"
    :default-expanded="groups[0]?.key"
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
      v-for="group in groups"
      :key="group.key"
      #[`group-${group.key}`]="{ active }"
    >
      <PaginatedCheckboxList
        v-model="draftFilters[group.key]"
        :url="getOptionsUrl(group)"
        :label-key="getOptionLabelKey(group)"
        :value-key="group.valueKey ?? group.key"
        :sort-by="group.sortBy"
        :search-param-key="group.searchParamKey ?? 'search'"
        :search-placeholder="group.searchPlaceholder ?? `Search ${group.label.toLowerCase()}...`"
        :active="active"
        @loaded-values="loadedValuesByGroup[group.key] = $event"
        @search-change="searchByGroup[group.key] = $event"
      />
    </template>
  </FilterPopoverLayout>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import FilterPopoverLayout, {
  type ActiveDisplayItem,
  type FilterGroup,
} from '@/components/~global/FilterPopoverLayout.vue';
import PaginatedCheckboxList from '@/components/~global/PaginatedCheckboxList.vue';

export interface SelectableRecordFilterGroup extends FilterGroup {
  url?: string;
  labelKey?: string | ((option: Record<string, unknown>) => string);
  valueKey?: string;
  sortBy?: string;
  useEmployeeScope?: boolean;
  searchParamKey?: string;
  searchPlaceholder?: string;
}

const props = defineProps<{
  open: boolean;
  filters: Record<string, string[]>;
  groups: SelectableRecordFilterGroup[];
  selectAllUrl: string;
  employeeId?: string;
}>();

const emit = defineEmits<{
  close: [];
  apply: [filters: Record<string, string[]>];
  clear: [];
}>();

const draftFilters = reactive<Record<string, string[]>>({});
const loadedValuesByGroup = reactive<Record<string, string[]>>({});
const searchByGroup = reactive<Record<string, string>>({});
const displayLabelMap = reactive<Record<string, Record<string, string>>>({});
const { notify } = useNotify();

const getOptionsUrl = (group: SelectableRecordFilterGroup) =>
  group.url && props.employeeId && group.useEmployeeScope !== false
    ? `${group.url}/employee/${encodeURIComponent(props.employeeId)}`
    : group.url;

const getOptionLabelKey = (group: SelectableRecordFilterGroup) => {
  if (typeof group.labelKey !== 'function') {
    return group.labelKey ?? group.key;
  }

  const labelFormatter = group.labelKey;
  const valueKey = group.valueKey ?? group.key;

  return (option: Record<string, unknown>) => {
    const label = labelFormatter(option);
    const value = String(option[valueKey] ?? '');
    if (value) {
      displayLabelMap[group.key] ??= {};
      displayLabelMap[group.key][value] = label;
    }
    return label;
  };
};

watch(
  () => [props.open, props.groups, props.filters] as const,
  ([isOpen]) => {
    if (!isOpen) return;

    props.groups.forEach(({ key }) => {
      draftFilters[key] = [...(props.filters[key] ?? [])];
      loadedValuesByGroup[key] ??= [];
      searchByGroup[key] ??= '';
    });
  },
  { deep: true }
);

const activeDisplayItems = computed<ActiveDisplayItem[]>(() =>
  props.groups.flatMap(({ key }) =>
    (draftFilters[key] ?? []).map((value) => ({
      groupKey: key,
      value,
      label: displayLabelMap[key]?.[value] ?? value,
    }))
  )
);

const getBadgeCount = (key: string) => draftFilters[key]?.length ?? 0;

const isGroupChecked = (key: string) => {
  const selected = draftFilters[key] ?? [];
  const loaded = loadedValuesByGroup[key] ?? [];
  return loaded.length > 0 && loaded.every((value) => selected.includes(value));
};

const isGroupIndeterminate = (key: string) => {
  const selected = draftFilters[key] ?? [];
  const loaded = loadedValuesByGroup[key] ?? [];
  const selectedCount = loaded.filter((value) => selected.includes(value)).length;
  return selectedCount > 0 && selectedCount < loaded.length;
};

const isGroupSelectDisabled = (key: string) =>
  !searchByGroup[key]?.trim() && !(draftFilters[key]?.length ?? 0);

const applyFilters = () => {
  emit(
    'apply',
    Object.fromEntries(
      props.groups.map(({ key }) => [key, [...(draftFilters[key] ?? [])]])
    )
  );
};

const clearFilters = () => {
  props.groups.forEach(({ key }) => {
    draftFilters[key] = [];
  });
  emit('clear');
};

const removeActiveItem = (key: string, value: string | number) => {
  draftFilters[key] = (draftFilters[key] ?? []).filter(
    (selected) => selected !== value
  );
};

interface SelectAllOption {
  [key: string]: unknown;
}

const handleToggleGroupSelect = async (key: string, checked: boolean) => {
  if (!checked) {
    draftFilters[key] = [];
    return;
  }

  const search = searchByGroup[key]?.trim();
  if (!search) return;

  const group = props.groups.find((item) => item.key === key);
  const searchParamKey = group?.searchParamKey ?? 'search';
  const params: Record<string, string> = { [searchParamKey]: search };
  if (props.employeeId) params.employeeId = props.employeeId;

  try {
    const response = await api.get<{ data: SelectAllOption[] }>(
      props.selectAllUrl,
      { params }
    );
    draftFilters[key] = [
      ...new Set(
        response.data.flatMap((option) =>
          String(option[key] ?? '')
            .split(',')
            .map((value) => value.trim())
            .filter(Boolean)
        )
      ),
    ];
  } catch (error) {
    console.error(`Failed to select all ${key} filter options`, error);
    notify({
      type: 'error',
      message: 'Failed to select all options. Please try again.',
    });
  }
};
</script>
