<template>
  <section class="section">
    <div class="container is-max-widescreen">
      <h1 class="title is-4 mb-5">
        Search Results for: "{{ currentKeyword }}"
      </h1>

      <div v-if="isLoading" class="has-text-centered py-6">
        <span class="icon is-large has-text-info">
          <i class="fas fa-spinner fa-pulse fa-2x"></i>
        </span>
        <p>Searching globally...</p>
      </div>

      <div
        v-else-if="!isLoading && searchResults.length === 0"
        class="notification is-warning is-light"
      >
        No results found across all modules for "{{ currentKeyword }}".
      </div>

      <div v-else>
        <div
          v-for="section in searchResults"
          :key="section.type"
          class="mb-6 box"
        >
          <h2 class="subtitle is-5 has-text-weight-bold has-text-info mb-3">
            <i class="fas fa-folder-open mr-2"></i> {{ section.title }}
          </h2>
          <hr class="mt-0 mb-4" />

          <div v-if="section.type === 'EMPLOYEE'">
            <EmployeeTable
              :search-keyword="section.data?.[0]?.name ?? currentKeyword"
            />
          </div>

          <div v-else-if="section.type === 'EMPLOYMENT'">
            <EmploymentTable
              :search-keyword="section.data?.[0]?.name ?? currentKeyword"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';

// 1. Import komponen Tabel Anda
import EmployeeTable from '@/components/employee/EmployeeTable.vue';
import EmploymentTable from '@/components/employment/EmploymentTable.vue';
import { DataResponse, GlobalSearchResponseDto } from '@/types/global';
import { api } from '@/boot/axios';

// Import api/axios client Anda dan DTO
// import { api } from '@/setup/axios';
// import type { DataResponse, GlobalSearchResponseDto } from '@/types/globalsearch';

const route = useRoute();

const currentKeyword = ref('');
const searchResults = ref<any[]>([]); // Atau gunakan interface GlobalSearchSection[]
const isLoading = ref(false);

const performGlobalSearch = async (keyword: string) => {
  if (!keyword) return;

  currentKeyword.value = keyword;
  isLoading.value = true;
  searchResults.value = [];

  try {
    const response = await api.get<DataResponse<GlobalSearchResponseDto>>(
      `/api/hcadmin/global-search?q=${encodeURIComponent(keyword)}`
    );

    // Set results berdasarkan JSON dari backend Anda
    if (response.data && response.data.results) {
      searchResults.value = response.data.results;
    }
  } catch (error) {
    console.error('Failed to fetch global search', error);
  } finally {
    isLoading.value = false;
  }
};

// Jalankan pencarian saat halaman pertama dibuka
onMounted(() => {
  const query = route.query.q as string;
  if (query) {
    performGlobalSearch(query);
  }
});

// Jalankan pencarian ulang jika user mengganti kata kunci pencarian dari Navbar
watch(
  () => route.query.q,
  (newQuery) => {
    if (newQuery) performGlobalSearch(newQuery as string);
  }
);
</script>
