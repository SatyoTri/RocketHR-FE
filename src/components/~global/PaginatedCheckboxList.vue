<template>
  <div class="paginated-checkbox-list">
    <div class="option-search">
      <i class="fas fa-search"></i>
      <input
        v-model="searchQuery"
        type="search"
        :placeholder="searchPlaceholder"
        @click.stop
      />
    </div>

    <div class="options-list" @scroll="handleScroll">
      <label
        v-for="(option, index) in visibleOptions"
        :key="`${String(option[valueKey])}-${index}`"
        class="option-item"
      >
        <span class="option-label">{{
          typeof props.labelKey === 'function'
            ? props.labelKey(option)
            : option[props.labelKey]
        }}</span>
        <input
          type="checkbox"
          class="custom-checkbox"
          :checked="isSelected(option)"
          @change="toggleOption(option)"
        />
      </label>

      <div v-if="loading" class="options-status">
        <i class="fas fa-circle-notch fa-spin"></i>
        Loading...
      </div>
      <div v-else-if="errorMessage" class="options-status has-text-danger">
        {{ errorMessage }}
        <button type="button" class="retry-button" @click="retry">Retry</button>
      </div>
      <div v-else-if="visibleOptions.length === 0" class="options-status">
        No data found
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type {
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';

type Option = Record<string, unknown>;

const props = withDefaults(
  defineProps<{
    url?: string;
    options?: Option[];
    labelKey: string | ((option: Option) => string);
    sortBy?: string;
    valueKey: string;
    modelValue: string[];
    active?: boolean;
    searchPlaceholder?: string;
    rowsPerPage?: number;
  }>(),
  {
    active: true,
    options: () => [],
    searchPlaceholder: 'Search...',
    rowsPerPage: 10,
  }
);

const emit = defineEmits<{
  'update:modelValue': [values: string[]];
}>();

const apiOptions = ref<Option[]>([]);
const searchQuery = ref('');
const loading = ref(false);
const errorMessage = ref('');
const hasMore = ref(true);
const currentPage = ref(0);
const requestVersion = ref(0);
const visibleOptions = computed(() => {
  if (props.url) return apiOptions.value;

  const keyword = searchQuery.value.trim().toLowerCase();
  return props.options.filter((option) =>
    String(
      typeof props.labelKey === 'function'
        ? props.labelKey(option)
        : option[props.labelKey]
    )
      .toLowerCase()
      .includes(keyword)
  );
});

const createPagination = (page: number): PaginationDto => {
  // Ambil nama kolom string yang valid untuk backend
  const sortField =
    props.sortBy ??
    (typeof props.labelKey === 'string' ? props.labelKey : props.valueKey);

  return {
    page,
    sortBy: sortField, // TypeScript dijamin menerima tipe string
    rowsPerPage: props.rowsPerPage,
    descending: false,
  };
};

const fetchPage = async (page: number, append: boolean) => {
  if (
    loading.value ||
    !props.url ||
    !props.active ||
    (append && !hasMore.value)
  ) {
    return;
  }

  const version = ++requestVersion.value;
  loading.value = true;
  errorMessage.value = '';

  const params = new URLSearchParams();
  const keyword = searchQuery.value.trim();
  if (keyword) params.append('search', keyword);

  const request: TableRequestDto = {
    pagination: createPagination(page),
    params,
  };

  try {
    const response = await paginationRequest<Option>(props.url, request);
    if (version !== requestVersion.value) return;

    const pageData: PageDto<Option> = response.data;
    const content = pageData.content ?? [];
    apiOptions.value = append ? [...apiOptions.value, ...content] : content;
    currentPage.value = page;
    hasMore.value = !pageData.last && content.length >= props.rowsPerPage;
  } catch (error) {
    if (version !== requestVersion.value) return;
    console.error(`Failed to fetch filter options from ${props.url}`, error);
    errorMessage.value = 'Failed to load options.';
  } finally {
    if (version === requestVersion.value) loading.value = false;
  }
};

let searchTimer: ReturnType<typeof setTimeout> | undefined;

watch(
  () => props.active,
  (active) => {
    if (!active) {
      requestVersion.value += 1;
      loading.value = false;
      return;
    }
    if (props.url && currentPage.value === 0 && !loading.value) {
      void fetchPage(1, false);
    }
  },
  { immediate: true }
);

watch(searchQuery, () => {
  if (!props.url) return;

  clearTimeout(searchTimer);
  requestVersion.value += 1;
  loading.value = false;
  currentPage.value = 0;
  hasMore.value = true;
  apiOptions.value = [];
  errorMessage.value = '';

  if (!props.active) return;
  searchTimer = setTimeout(() => {
    void fetchPage(1, false);
  }, 400);
});

const isSelected = (option: Option) =>
  props.modelValue.includes(String(option[props.valueKey] ?? ''));

const toggleOption = (option: Option) => {
  const value = String(option[props.valueKey] ?? '');
  if (!value) return;

  const selectedValues = new Set(props.modelValue);
  if (selectedValues.has(value)) selectedValues.delete(value);
  else selectedValues.add(value);

  emit('update:modelValue', [...selectedValues]);
};

const handleScroll = (event: Event) => {
  const target = event.currentTarget as HTMLElement;
  const isNearBottom =
    target.scrollHeight - target.scrollTop <= target.clientHeight + 5;

  if (isNearBottom && !loading.value && hasMore.value) {
    void fetchPage(currentPage.value + 1, true);
  }
};

const retry = () => {
  void fetchPage(
    currentPage.value === 0 ? 1 : currentPage.value + 1,
    currentPage.value > 0
  );
};
</script>

<style scoped>
.option-search {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 8px;
  padding: 6px 8px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  color: #9ca3af;
}

.option-search input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  color: #374151;
  font-size: 13px;
}

.options-list {
  max-height: 220px;
  overflow-y: auto;
}

.option-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 8px 4px;
  color: #6b7280;
  font-size: 14px;
  cursor: pointer;
}

.option-label {
  overflow-wrap: anywhere;
}

.options-status {
  padding: 10px 4px;
  color: #9ca3af;
  font-size: 12px;
  text-align: center;
}

.retry-button {
  margin-left: 6px;
  border: 0;
  background: transparent;
  color: inherit;
  text-decoration: underline;
  cursor: pointer;
}

.custom-checkbox {
  appearance: none;
  flex: 0 0 18px;
  width: 18px;
  height: 18px;
  border: 1px solid #9ca3af;
  border-radius: 4px;
  outline: none;
  cursor: pointer;
  position: relative;
  background-color: white;
}

.custom-checkbox:checked {
  background-color: #22c55e;
  border-color: #22c55e;
}

.custom-checkbox:checked::after {
  content: '';
  position: absolute;
  top: 1px;
  left: 5px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
</style>
