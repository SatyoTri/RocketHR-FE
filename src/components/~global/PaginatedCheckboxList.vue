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

    <div
      class="options-list"
      :aria-busy="loading"
      @scroll.passive="handleScroll"
    >
      <label
        v-for="(option, index) in visibleOptions"
        :key="`${String(option[valueKey])}-${index}`"
        class="option-item"
      >
        <input
          type="checkbox"
          class="custom-checkbox"
          :checked="isSelected(option)"
          @change="toggleOption(option)"
        />
        <span class="option-label">{{ getOptionLabel(option) }}</span>
      </label>

      <div
        v-if="loading"
        class="options-status"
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
        class="options-status has-text-danger"
        role="alert"
      >
        {{ errorMessage }}
        <button type="button" class="retry-button" @click="retry">Retry</button>
      </div>
      <div v-else-if="visibleOptions.length === 0" class="options-status">
        No data found
      </div>
      <div
        v-else-if="props.url && hasMore"
        class="options-status load-more-hint"
      >
        <i class="fas fa-arrow-down" aria-hidden="true"></i>
        <span>
          Scroll to load more ({{ apiOptions.length }} of
          {{ totalOptions ?? 'more' }} options loaded)
        </span>
      </div>
      <div
        v-else-if="props.url && apiOptions.length > 0"
        class="options-status"
        role="status"
      >
        <i class="fas fa-check-circle" aria-hidden="true"></i>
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
.option-search {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 8px;
  padding: 6px 8px;
  border: 1px solid var(--color-grey-200);
  border-radius: var(--radius-control);
  color: var(--color-grey-400);
}

.option-search input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  color: var(--color-grey-600);
  font-size: var(--font-size-b3);
}

.options-list {
  max-height: 220px;
  overflow-y: auto;
  padding-left: 20px; /* Tambahkan ruang untuk garis hierarki di sebelah kiri */
  padding-top: 4px;
}

.option-item {
  display: flex;
  justify-content: flex-start; /* Ubah dari space-between ke flex-start */
  align-items: center;
  gap: 12px; /* Jarak antara checkbox dan teks */
  padding: 8px 4px;
  color: var(--color-grey-500);
  font-size: var(--font-size-b2);
  cursor: pointer;
  position: relative; /* Penting untuk pseudo-element garis */
}

/* Garis L (melengkung) menuju ke checkbox */
.option-item::before {
  content: '';
  position: absolute;
  left: -16px;
  top: -10px; /* Menyambung dengan elemen di atasnya */
  bottom: 50%;
  width: 14px;
  border-left: 1px solid var(--color-grey-300, #cbd5e1);
  border-bottom: 1px solid var(--color-grey-300, #cbd5e1);
  border-bottom-left-radius: 8px; /* Lengkungan garis seperti di gambar */
}

/* Potong garis menonjol ke atas pada item pertama */
.option-item:first-of-type::before {
  top: 0;
}

/* Garis lurus ke bawah untuk menyambung ke item berikutnya */
.option-item::after {
  content: '';
  position: absolute;
  left: -16px;
  top: 50%;
  bottom: -10px;
  border-left: 1px solid var(--color-grey-300, #cbd5e1);
}

/* Hilangkan garis yang menerus ke bawah untuk item terakhir */
.option-item:last-of-type::after {
  display: none;
}

.option-label {
  overflow-wrap: anywhere;
}

/* ... Class status lainnya tetap sama ... */
.options-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 4px;
  color: var(--color-grey-400);
  font-size: var(--font-size-c1);
  text-align: center;
}
.load-more-hint {
  color: var(--color-grey-500);
}
.retry-button {
  margin-left: 6px;
  border: 0;
  background: transparent;
  color: inherit;
  text-decoration: underline;
  cursor: pointer;
}

/* Modifikasi pada Checkbox sesuai gambar */
.custom-checkbox {
  appearance: none;
  flex: 0 0 20px;
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--color-grey-300, #cbd5e1);
  border-radius: 6px; /* Lebih membulat (rounded) sesuai desain gambar */
  outline: none;
  cursor: pointer;
  position: relative;
  background-color: white;
  transition: all 0.2s ease-in-out;
  margin: 0;
}

.custom-checkbox:checked {
  background-color: var(
    --color-green-500,
    #22c55e
  ); /* Menggunakan warna hijau cerah */
  border-color: var(--color-green-500, #22c55e);
}

/* Checkmark putih di tengah */
.custom-checkbox:checked::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 6.5px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2.5px 2.5px 0;
  transform: rotate(45deg);
}
</style>
