<template>
  <div ref="searchContainer" class="relative w-full max-w-[400px]">
    <div class="relative w-full">
      <span
        class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-subtle"
      >
        <i
          class="text-xs"
          :class="isLoading ? 'fas fa-circle-notch fa-spin text-brand-primary' : 'fas fa-search'"
        ></i>
      </span>
      <input
        v-model="searchQuery"
        class="h-9 w-full rounded-full border border-border bg-canvas pl-9 pr-4 text-sm text-ink-primary placeholder:text-ink-subtle transition-colors duration-150 focus:border-brand-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
        type="text"
        placeholder="Search modules, employees, or announcements"
        @input="handleInput"
        @focus="openDropdown"
        @keyup.enter="goToFullSearch"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
// Script Anda tetap sama (Tidak ada perubahan)
import { api } from '@/boot/axios';
import { GlobalSearchResponseDto, GlobalSearchSection } from '@/types/global';
import { DefaultResponse } from '@/types/response';
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const searchQuery = ref('');
const searchResults = ref<GlobalSearchSection[]>([]);
const isLoading = ref(false);
const isDropdownOpen = ref(false);
const searchContainer = ref<HTMLElement | null>(null);

let debounceTimeout: ReturnType<typeof setTimeout>;

const openDropdown = () => {
  isDropdownOpen.value = true;
};

const closeDropdown = () => {
  isDropdownOpen.value = false;
};

const handleInput = () => {
  isDropdownOpen.value = true;
  clearTimeout(debounceTimeout);

  if (!searchQuery.value.trim()) {
    searchResults.value = [];
    return;
  }

  debounceTimeout = setTimeout(() => {
    fetchResults();
  }, 500);
};

const fetchResults = async () => {
  isLoading.value = true;
  try {
    const response = await api.get<DefaultResponse<GlobalSearchResponseDto>>(
      `/api/hcadmin/global-search?q=${encodeURIComponent(searchQuery.value)}`
    );

    console.log('Hasil pencarian:', response);

    if (response.data && response.data.results) {
      searchResults.value = response.data.results;
    } else {
      searchResults.value = [];
    }
  } catch (error) {
    isLoading.value = false;
    console.error('Error fetching search results:', error);
    searchResults.value = [];
  } finally {
    isLoading.value = false;
  }
};

const handleClickOutside = (event: MouseEvent) => {
  if (
    searchContainer.value &&
    !searchContainer.value.contains(event.target as Node)
  ) {
    closeDropdown();
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});

const goToFullSearch = () => {
  closeDropdown();
  if (searchQuery.value.trim()) {
    router.push({
      name: 'global-search',
      query: { q: searchQuery.value.trim() },
    });
  }
};
</script>
