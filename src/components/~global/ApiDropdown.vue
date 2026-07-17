<template>
  <div class="dropdown" :class="{ 'is-active': isOpen }" ref="dropdownRef">
    <div class="dropdown-trigger">
      <button
        class="button is-fullwidth"
        :class="{
          'is-loading': loading && options.length === 0 && !searchQuery,
        }"
        style="justify-content: space-between"
        aria-haspopup="true"
        aria-controls="dropdown-menu"
        @click="toggleDropdown"
      >
        <span>{{ selectedLabel || placeholder }}</span>
        <span class="icon is-small">
          <i class="fas fa-angle-down" aria-hidden="true"></i>
        </span>
      </button>
    </div>

    <div
      class="dropdown-menu"
      id="dropdown-menu"
      role="menu"
      style="width: 100%"
    >
      <div class="dropdown-content">
        <!-- Input Pencarian Server-Side -->
        <div v-if="searchable" class="dropdown-item">
          <div
            class="control has-icons-left"
            :class="{ 'is-loading': loading }"
          >
            <input
              v-model="searchQuery"
              class="input is-small"
              type="text"
              placeholder="Ketik untuk mencari API..."
              @click.stop
            />
            <span class="icon is-small is-left">
              <i class="fas fa-search"></i>
            </span>
          </div>
        </div>
        <hr v-if="searchable" class="dropdown-divider" />

        <div style="max-height: 250px; overflow-y: auto" @scroll="handleScroll">
          <a
            v-for="option in mappedOptions"
            :key="option.value"
            href="#"
            class="dropdown-item"
            :class="{ 'is-active': option.value === modelValue }"
            @click.prevent="selectOption(option)"
          >
            {{ option.label }}
          </a>

          <div
            v-if="loading && options.length > 0"
            class="dropdown-item has-text-centered"
          >
            <span class="icon is-small has-text-grey">
              <i class="fas fa-circle-notch fa-spin"></i>
            </span>
          </div>

          <div
            v-if="!loading && options.length === 0"
            class="dropdown-item has-text-grey"
          >
            Data tidak ditemukan
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { paginationRequest } from '@/types/pagination/apiHelper';
import type {
  PaginationDto,
  TableRequestDto,
  PageDto,
} from '@/types/pagination/pagination';

const props = defineProps<{
  modelValue: string | number | null;
  url: string;
  labelKey: string;
  valueKey: string;
  placeholder?: string;
  searchable?: boolean;
}>();

const emit = defineEmits(['update:modelValue', 'change']);

const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);
const options = ref<any[]>([]);
const loading = ref(false);
const searchQuery = ref('');

const pagination = ref<PaginationDto>({
  page: 1,
  rowsPerPage: 10,
  sortBy: props.labelKey,
  descending: false,
});

const isLastPage = ref(false);

const mappedOptions = computed(() => {
  return options.value.map((item) => ({
    label: item[props.labelKey],
    value: item[props.valueKey],
    original: item,
  }));
});

// Cache label agar ketika dropdown ditutup, nama yang dipilih tetap muncul
// (meskipun options API di-reset/dikosongkan)
const cachedLabel = ref<string | null>(null);

const selectedLabel = computed(() => {
  const selected = mappedOptions.value.find(
    (opt) => opt.value === props.modelValue
  );
  if (selected) cachedLabel.value = selected.label;
  return selected ? selected.label : cachedLabel.value;
});

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
  if (isOpen.value && options.value.length === 0) {
    fetchData();
  }
};

const selectOption = (option: any) => {
  emit('update:modelValue', option.value);
  emit('change', option.original);
  isOpen.value = false;
};

const fetchData = async () => {
  if (loading.value || isLastPage.value) return;
  loading.value = true;

  const searchParams = new URLSearchParams();
  if (searchQuery.value) {
    searchParams.append('search', searchQuery.value);
  }

  const tablePropsRequest: TableRequestDto = {
    pagination: pagination.value,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<any>(props.url, tablePropsRequest);
    const pageDto: PageDto<any> = response.data;

    // Gabungkan jika ini dari infinite scroll, timpa jika ini dari search baru
    if (pagination.value.page === 1) {
      options.value = pageDto.content;
    } else {
      options.value = [...options.value, ...pageDto.content];
    }

    isLastPage.value = pageDto.last;
  } catch (error) {
    console.error('Gagal mengambil data dropdown', error);
  } finally {
    loading.value = false;
  }
};

// DEBOUNCE LOGIC UNTUK SEARCH
let debounceTimer: ReturnType<typeof setTimeout>;

watch(searchQuery, () => {
  // Clear timer sebelumnya jika user masih mengetik
  clearTimeout(debounceTimer);

  // Tunggu 500ms setelah user berhenti mengetik, baru hit API
  debounceTimer = setTimeout(() => {
    options.value = []; // Reset data lama
    pagination.value.page = 1; // Kembali ke halaman 1
    isLastPage.value = false;
    fetchData();
  }, 500);
});

const handleScroll = (event: Event) => {
  const target = event.target as HTMLElement;
  const bottomThreshold = 5;
  const isBottom =
    target.scrollHeight - target.scrollTop <=
    target.clientHeight + bottomThreshold;

  if (isBottom && !loading.value && !isLastPage.value) {
    pagination.value.page++;
    fetchData();
  }
};

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
};

onMounted(() => document.addEventListener('click', handleClickOutside));
onUnmounted(() => document.removeEventListener('click', handleClickOutside));
</script>
