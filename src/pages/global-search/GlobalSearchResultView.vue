<template>
  <div class="container is-max-widescreen">
    <h1 class="title is-4 mb-5">Search Results for: "{{ currentKeyword }}"</h1>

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
      <div v-for="section in searchResults" :key="section.type" class="mb-4">
        <h2 class="subtitle is-5 has-text-weight-bold has-text-info mb-3">
          {{ section.title }}
        </h2>
        <hr class="mt-0 mb-4" />

        <div v-if="section.type === 'EMPLOYEE'">
          <EmployeeTable
            :filter-ids="section.data.map((item) => item.id).join(' , ')"
          />
        </div>

        <div v-else-if="section.type === 'EMPLOYMENT'">
          <EmploymentTable
            :filter-ids="section.data.map((item) => item.id).join(' , ')"
          />
        </div>
        <div v-else-if="section.type === 'EMPLOYEE_PAYROLL'">
          <EmployeePayrollTable
            :filter-ids="section.data.map((item) => item.id).join(' , ')"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';

import EmployeeTable from '@/components/employee/EmployeeTable.vue';
import EmploymentTable from '@/components/employment/EmploymentTable.vue';
import { GlobalSearchResponseDto, GlobalSearchSection } from '@/types/global';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';
import EmployeePayrollTable from '@/components/employment/employee-payroll/EmployeePayrollTable.vue';

const route = useRoute();

const currentKeyword = ref('');
const searchResults = ref<GlobalSearchSection[]>([]);
const isLoading = ref(false);

const performGlobalSearch = async (keyword: string) => {
  if (!keyword) return;

  currentKeyword.value = keyword;
  isLoading.value = true;
  searchResults.value = [];

  try {
    const response = await api.get<DefaultResponse<GlobalSearchResponseDto>>(
      `/api/hcadmin/global-search?q=${encodeURIComponent(keyword)}`
    );

    if (response.data && response.data.results) {
      searchResults.value = response.data.results;
    }
  } catch (error) {
    console.error('Failed to fetch global search', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  const query = route.query.q as string;
  if (query) {
    performGlobalSearch(query);
  }
});

watch(
  () => route.query.q,
  (newQuery) => {
    if (newQuery) performGlobalSearch(newQuery as string);
  }
);
</script>
