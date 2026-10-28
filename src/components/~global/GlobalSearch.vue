<!-- Template dan Script tidak perlu banyak diubah, hanya memastikan class Bulma bekerja sempurna. -->
<template>
  <div class="navbar-item global-search-container px-0" ref="searchContainer">
    <div :class="['dropdown w-100', { 'is-active': isDropdownOpen }]">
      <!-- Input Search -->
      <div class="dropdown-trigger w-100">
        <div class="field w-100">
          <p
            :class="[
              'control has-icons-left w-100',
              { 'is-loading': isLoading },
            ]"
          >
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

<style scoped>
.global-search-container {
  /* HAPUS width: 400px; */
  width: 100%;
  max-width: 400px; /* Gunakan max-width agar responsif mengikuti parent */
}

.w-100 {
  width: 100%;
}

.search-input {
  background-color: var(--color-grey-50);
  border: none;
  box-shadow: none;
  width: 100%; /* Pastikan input mengambil semua ruang yang tersedia */
}

.search-input:focus {
  background-color: var(--color-white-100);
  border: 1px solid var(--color-blue-600);
}

.search-results {
  max-height: 400px;
  overflow-y: auto;
  border-radius: var(--radius-container);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  padding: 0.5rem 0;
}

.result-item {
  transition: background-color 0.2s ease;
  padding: 10px 15px;
}

.result-item:hover {
  background-color: var(--color-blue-50);
}

.dropdown-divider {
  margin: 0.5rem 0;
}
</style>
