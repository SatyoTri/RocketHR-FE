<template>
  <div class="w-full">
    <div
      class="mb-2 flex items-center gap-2 rounded-md border border-border bg-surface px-2.5 py-1.5 text-ink-subtle transition-colors focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-ring/20"
    >
      <i class="fas fa-search text-xs"></i>
      <input
        v-model="searchQuery"
        type="search"
        class="w-full min-w-0 border-0 bg-transparent text-xs text-ink-primary placeholder:text-ink-subtle focus:outline-none"
        :placeholder="searchPlaceholder"
        @click.stop
      />
    </div>

    <div
      class="max-h-[220px] overflow-y-auto pl-5 pt-1"
      :aria-busy="loading"
      @scroll.passive="handleScroll"
    >
      <label
        v-for="(option, index) in visibleOptions"
        :key="`${String(option[valueKey])}-${index}`"
        class="option-item relative flex cursor-pointer items-center gap-3 py-1.5 pl-1 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
      >
        <input
          type="checkbox"
          class="h-4.5 w-4.5 shrink-0 cursor-pointer rounded border-border-strong accent-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring/40"
          :checked="isSelected(option)"
          @change="toggleOption(option)"
        />
        <span class="break-words">{{ getOptionLabel(option) }}</span>
      </label>

      <div
        v-if="loading"
        class="flex items-center justify-center gap-2 py-2.5 text-center text-xs text-ink-muted"
        role="status"
        aria-live="polite"
      >
        <i class="fas fa-circle-notch fa-spin" aria-hidden="true"></i>
        <span>{{
          apiOptions.length ? 'Loading more options...' : 'Loading options...'
        }}</span>
      </div>
      <div
        v-else-if="errorMessage"
        class="flex items-center justify-center gap-2 py-2.5 text-center text-xs text-semantic-danger"
        role="alert"
      >
        {{ errorMessage }}
        <button
          type="button"
          class="cursor-pointer font-medium underline"
          @click="retry"
        >
          Retry
        </button>
      </div>
      <div
        v-else-if="visibleOptions.length === 0"
        class="py-2.5 text-center text-xs text-ink-muted"
      >
        No data found
      </div>
      <div
        v-else-if="props.url && hasMore"
        class="flex items-center justify-center gap-2 py-2.5 text-center text-xs text-ink-muted"
      >
        <i class="fas fa-arrow-down" aria-hidden="true"></i>
        <span>
          Scroll to load more ({{ apiOptions.length }} of
          {{ totalOptions ?? 'more' }} options loaded)
        </span>
      </div>
      <div
        v-else-if="props.url && apiOptions.length > 0"
        class="flex items-center justify-center gap-1.5 py-2.5 text-center text-xs text-ink-subtle"
        role="status"
      >
        <i class="fas fa-check-circle text-brand-primary" aria-hidden="true"></i>
        <span>All options loaded</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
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
    searchParamKey?: string;
    additionalParams?: Record<string, string>;
  }>(),
  {
    active: true,
    options: () => [],
    searchPlaceholder: 'Search...',
    rowsPerPage: 10,
    searchParamKey: 'search',
  }
);

const emit = defineEmits<{
  'update:modelValue': [values: string[]];
  'loaded-values': [values: string[]];
  'search-change': [value: string];
}>();

const apiOptions = ref<Option[]>([]);
const searchQuery = ref('');
const loading = ref(false);
const errorMessage = ref('');
const hasMore = ref(true);
const currentPage = ref(0);
const totalOptions = ref<number | null>(null);
const requestVersion = ref(0);

const getOptionLabel = (option: Option) =>
  typeof props.labelKey === 'function'
    ? props.labelKey(option)
    : String(option[props.labelKey] ?? '');

const visibleOptions = computed(() => {
  if (props.url) return apiOptions.value;

  const keyword = searchQuery.value.trim().toLowerCase();
  return props.options.filter((option) =>
    getOptionLabel(option).toLowerCase().includes(keyword)
  );
});
const loadedOptions = computed(() =>
  props.url ? apiOptions.value : props.options
);

watch(
  loadedOptions,
  (options) => {
    const values = options
      .map((option) => String(option[props.valueKey] ?? ''))
      .filter(Boolean);
    emit('loaded-values', [...new Set(values)]);
  },
  { immediate: true }
);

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

const fetchPage = async (page: number, append = false) => {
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
  if (keyword) params.append(props.searchParamKey, keyword);
  Object.entries(props.additionalParams ?? {}).forEach(([key, value]) => {
    params.append(key, value);
  });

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
    totalOptions.value = pageData.totalElements;
    hasMore.value = content.length > 0 && !pageData.last;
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
  () => props.additionalParams,
  () => {
    if (!props.url) return;

    clearTimeout(searchTimer);
    requestVersion.value += 1;
    loading.value = false;
    currentPage.value = 0;
    hasMore.value = true;
    apiOptions.value = [];
    totalOptions.value = null;
    errorMessage.value = '';

    if (props.active) void fetchPage(1, false);
  },
  { deep: true }
);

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

watch(searchQuery, (value) => {
  emit('search-change', value);

  if (!props.url) return;

  clearTimeout(searchTimer);
  requestVersion.value += 1;
  loading.value = false;
  currentPage.value = 0;
  hasMore.value = true;
  apiOptions.value = [];
  totalOptions.value = null;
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
  void fetchPage(currentPage.value + 1, currentPage.value > 0);
};

onBeforeUnmount(() => {
  clearTimeout(searchTimer);
  requestVersion.value += 1;
});
</script>

<style scoped>
/* Hierarchy connector lines */
.option-item::before {
  content: '';
  position: absolute;
  left: -16px;
  top: -10px;
  bottom: 50%;
  width: 14px;
  border-left: 1px solid var(--color-border-strong);
  border-bottom: 1px solid var(--color-border-strong);
  border-bottom-left-radius: 6px;
}

.option-item:first-of-type::before {
  top: 0;
}

.option-item::after {
  content: '';
  position: absolute;
  left: -16px;
  top: 50%;
  bottom: -10px;
  border-left: 1px solid var(--color-border-strong);
}

.option-item:last-of-type::after {
  display: none;
}
</style>
