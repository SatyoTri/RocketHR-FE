<template>
  <div class="navbar-item global-search-container" ref="searchContainer">
    <div :class="['dropdown', { 'is-active': isDropdownOpen }]">
      <!-- Input Search -->
      <div class="dropdown-trigger w-100">
        <div class="field w-100">
          <p :class="['control has-icons-left', { 'is-loading': isLoading }]">
            <input
              class="input is-rounded search-input"
              type="text"
              placeholder="Press Enter to search..."
              v-model="searchQuery"
              @input="handleInput"
              @focus="openDropdown"
              @keyup.enter="goToFullSearch"
            />
            <span class="icon is-small is-left">
              <i class="fas fa-search"></i>
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '@/boot/axios';
import { DataResponse, GlobalSearchResponseDto } from '@/types/global';
import { ApiResponse } from '@/types/pagination/pagination';
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
// import axios from 'axios'; // Gunakan instance axios/api client Anda

const router = useRouter();

// --- Interfaces berdasarkan DTO Spring Boot ---
interface SearchData {
  id: string;
  name?: string;
  employeeName?: string;
  email?: string;
  positionName?: string;
  departmentName?: string;
  employeeStatus?: string;
}

interface SearchSection {
  type: string;
  label: string;
  count: number;
  hasMore: boolean;
  data: SearchData[];
}

const searchQuery = ref('');
const searchResults = ref<SearchSection[]>([]);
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
    // 1. Ubah tipe menjadi DataResponse
    const response = await api.get<any, DataResponse<GlobalSearchResponseDto>>(
      `/api/hcadmin/global-search?q=${encodeURIComponent(searchQuery.value)}`
    );

    console.log('Hasil pencarian:', response);

    // 2. Ambil array 'results' dari dalam response.data
    if (response.data && response.data.results) {
      searchResults.value = response.data.results;
    } else {
      searchResults.value = [];
    }
  } catch (error) {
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

<style scoped>
.global-search-container {
  width: 400px; /* Sesuaikan dengan kebutuhan navbar Anda */
}

.w-100 {
  width: 100%;
}

.search-input {
  background-color: #f5f6fa;
  border: none;
  box-shadow: none;
}

.search-input:focus {
  background-color: #ffffff;
  border: 1px solid #3e8ed0;
}

.search-results {
  max-height: 400px;
  overflow-y: auto;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  padding: 0.5rem 0;
}

.result-item {
  transition: background-color 0.2s ease;
  padding: 10px 15px;
}

.result-item:hover {
  background-color: #f0f4f8;
}

.dropdown-divider {
  margin: 0.5rem 0;
}
</style>
