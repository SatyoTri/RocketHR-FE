<template>
  <div class="search-page-container p-5">
    <!-- Header Section (Title & Search Bar) -->
    <div class="level search-header">
      <div class="level-left">
        <div class="is-flex is-align-items-center">
          <BackButton />
          <div>
            <h1 class="title is-4 mb-1">Search Result</h1>
            <p class="subtitle is-6 has-text-grey">
              Showing Result for "<strong>{{ currentKeyword }}</strong
              >"
            </p>
          </div>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="level-right">
        <div class="field has-addons">
          <div
            class="control has-icons-left has-icons-right search-input-control"
          >
            <input
              v-model="searchInput"
              class="input"
              type="text"
              placeholder="Search..."
              @keyup.enter="triggerSearch"
            />
            <span class="icon is-small is-left">
              <i class="fas fa-search"></i>
            </span>
            <span
              v-if="searchInput"
              class="icon is-small is-right is-clickable"
              @click="clearSearch"
            >
              <i class="fas fa-times"></i>
            </span>
          </div>
          <div class="control">
            <button class="button is-dark" @click="triggerSearch">
              Search
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Multiple Tabs (Garis Bawah & Underline Aktif) -->
    <div
      v-if="!isLoading && searchResults.length > 0"
      class="custom-filter-tabs is-flex is-align-items-center"
    >
      <!-- Tab "All" -->
      <div
        class="tab-item"
        :class="{ 'is-active': selectedCategory === 'ALL' }"
        @click="selectedCategory = 'ALL'"
      >
        <span class="tab-label">All</span>
        <span class="badge ml-2">{{ totalAllResults }}</span>
      </div>

      <!-- Tab Dynamic Menu -->
      <div
        v-for="section in searchResults"
        :key="section.type"
        class="tab-item"
        :class="{ 'is-active': selectedCategory === section.type }"
        @click="selectedCategory = section.type"
      >
        <span class="tab-label">{{ section.title }}</span>
        <span class="badge ml-2">{{ section.count }}</span>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="has-text-centered py-6">
      <span class="icon is-large has-text-info">
        <i class="fas fa-spinner fa-pulse fa-2x"></i>
      </span>
      <p class="mt-2 has-text-grey">Searching globally...</p>
    </div>

    <!-- Empty State -->
    <div
      v-else-if="!isLoading && filteredSections.length === 0"
      class="notification is-warning is-light mt-4"
    >
      No results found across all modules for "{{ currentKeyword }}".
    </div>

    <!-- Results Section Cards -->
    <div v-else class="results-wrapper">
      <div
        v-for="section in filteredSections"
        :key="section.type"
        class="card mb-5 section-card"
      >
        <!-- Dark Card Header -->
        <header class="card-header dark-header">
          <p class="card-header-title has-text-white is-size-6">
            <span class="icon mr-2">
              <i class="fas fa-list"></i>
            </span>
            {{ section.title }}
          </p>
          <button
            v-if="entityConfigs[section.type]?.routeName"
            class="button is-text has-text-white show-more-btn"
            @click="handleShowMore(section.type)"
          >
            <span>Open table</span>
            <span class="icon is-small">
              <i class="fas fa-arrow-right"></i>
            </span>
          </button>
        </header>

        <!-- Card Body Content (Dynamic Table Rendering) -->
        <div class="card-content p-0">
          <component
            :is="entityConfigs[section.type]?.component"
            v-if="entityConfigs[section.type]?.component"
            :filter-ids="getFilterIds(section.data)"
          />

          <!-- Fallback Table jika komponen spesifik belum terdaftar -->
          <div v-else class="table-container">
            <table class="table is-fullwidth is-hoverable mb-0">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>ID</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in section.data"
                  :key="`${item.id}-${index}`"
                >
                  <td>
                    {{ item.name || item.employeeNo || item.letterNo || '-' }}
                  </td>
                  <td>{{ item.id }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  ref,
  computed,
  onMounted,
  watch,
  defineAsyncComponent,
  type Component,
} from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { GlobalSearchResponseDto, GlobalSearchSection } from '@/types/global';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';
import BackButton from '@/components/~global/BackButton.vue';

interface EntityConfig {
  routeName: string;
  component: Component;
}

const route = useRoute();
const router = useRouter();

const currentKeyword = ref('');
const searchInput = ref('');
const searchResults = ref<GlobalSearchSection[]>([]);
const isLoading = ref(false);
const selectedCategory = ref<string>('ALL');

// Structuring Entity Configurations (Route Name & Async Component for Lazy Loading)
const entityConfigs: Record<string, EntityConfig> = {
  EMPLOYEE: {
    routeName: 'employee-list',
    component: defineAsyncComponent(
      () => import('@/components/employee/EmployeeTable.vue')
    ),
  },
  EMPLOYMENT: {
    routeName: 'employment',
    component: defineAsyncComponent(
      () => import('@/components/employment/EmploymentTable.vue')
    ),
  },
  EMPLOYEE_PAYROLL: {
    routeName: 'employee-payroll',
    component: defineAsyncComponent(
      () =>
        import(
          '@/components/employment/employee-payroll/EmployeePayrollTable.vue'
        )
    ),
  },
  ASSIGNMENT: {
    routeName: 'assignment',
    component: defineAsyncComponent(
      () => import('@/components/employment/assignment/AssignmentTable.vue')
    ),
  },
  EMPLOYEE_DISCIPLINE: {
    routeName: 'employee-discipline',
    component: defineAsyncComponent(
      () =>
        import('@/components/company/discipline/EmployeeDisciplineTable.vue')
    ),
  },
  BANK: {
    routeName: 'bank',
    component: defineAsyncComponent(
      () => import('@/components/payroll/bank/BankTable.vue')
    ),
  },
  BRANCH_CLASS: {
    routeName: 'branch-class',
    component: defineAsyncComponent(
      () => import('@/components/position/branch-class/BranchClassTable.vue')
    ),
  },
  COMPANY: {
    routeName: 'company',
    component: defineAsyncComponent(
      () => import('@/components/position/company/CompanyTable.vue')
    ),
  },
  COST_CENTER: {
    routeName: 'cost-center',
    component: defineAsyncComponent(
      () => import('@/components/position/cost-center/CostCenterTable.vue')
    ),
  },
  ELEMENT_VALUE_CODE: {
    routeName: 'element-value-code',
    component: defineAsyncComponent(
      () =>
        import('@/components/payroll/element-value-code/ElementValueTable.vue')
    ),
  },
  GRADE: {
    routeName: 'grade',
    component: defineAsyncComponent(
      () => import('@/components/payroll/grade/GradeTable.vue')
    ),
  },
  GROUP_LOCATION: {
    routeName: 'group-location',
    component: defineAsyncComponent(
      () =>
        import('@/components/position/group-location/GroupLocationTable.vue')
    ),
  },
  JOB_FAMILY: {
    routeName: 'job-family',
    component: defineAsyncComponent(
      () => import('@/components/position/job-family/JobFamilyTable.vue')
    ),
  },
  JOB_TITLE: {
    routeName: 'job-title',
    component: defineAsyncComponent(
      () => import('@/components/position/job-title/JobTitleTable.vue')
    ),
  },
  JOB_TITLE_GROUP: {
    routeName: 'job-title-group',
    component: defineAsyncComponent(
      () =>
        import('@/components/position/job-title-group/JobTitleGroupTable.vue')
    ),
  },
  MPP: {
    routeName: 'mpp',
    component: defineAsyncComponent(
      () => import('@/components/position/mpp/MppTable.vue')
    ),
  },
  MPP_DETAIL: {
    routeName: 'mpp-details',
    component: defineAsyncComponent(
      () => import('@/components/position/mpp/mpp-detail/MppDetailTable.vue')
    ),
  },
  MPP_TRANSACTION: {
    routeName: 'mpp-transaction',
    component: defineAsyncComponent(
      () =>
        import(
          '@/components/position/mpp/mpp-transaction/MppTransactionTable.vue'
        )
    ),
  },
  ORGANIZATION: {
    routeName: 'organization',
    component: defineAsyncComponent(
      () => import('@/components/position/organization/OrganizationTable.vue')
    ),
  },
  ORGANIZATION_GROUP: {
    routeName: 'organization-group',
    component: defineAsyncComponent(
      () =>
        import(
          '@/components/position/organization-group/OrganizationGroupTable.vue'
        )
    ),
  },
  POSITION: {
    routeName: 'position',
    component: defineAsyncComponent(
      () => import('@/components/position/PositionTable.vue')
    ),
  },
  POSITION_GROUP: {
    routeName: 'position-group',
    component: defineAsyncComponent(
      () =>
        import('@/components/position/position-group/PositionGroupTable.vue')
    ),
  },
  PAYROLL_ELEMENT: {
    routeName: 'payroll-element',
    component: defineAsyncComponent(
      () =>
        import('@/components/payroll/payroll-element/PayrollElementTable.vue')
    ),
  },
  PAYROLL_PERIOD: {
    routeName: 'payroll-period',
    component: defineAsyncComponent(
      () => import('@/components/payroll/payroll-period/PayrollPeriodTable.vue')
    ),
  },
  REGIONAL: {
    routeName: 'regional',
    component: defineAsyncComponent(
      () => import('@/components/position/regional/RegionalTable.vue')
    ),
  },
  TAX_LOCATION: {
    routeName: 'tax-location',
    component: defineAsyncComponent(
      () => import('@/components/position/tax-location/TaxLocationTable.vue')
    ),
  },
  WORK_LOCATION: {
    routeName: 'work-location',
    component: defineAsyncComponent(
      () => import('@/components/position/work-location/WorkLocationTable.vue')
    ),
  },
};

const totalAllResults = computed(() => {
  return searchResults.value.reduce((acc, curr) => acc + curr.count, 0);
});

const filteredSections = computed(() => {
  if (selectedCategory.value === 'ALL') {
    return searchResults.value;
  }
  return searchResults.value.filter(
    (item) => item.type === selectedCategory.value
  );
});

const getFilterIds = (data: Array<{ id: string | number }>) => {
  return data.map((item) => item.id).join(',');
};

const performGlobalSearch = async (keyword: string) => {
  if (!keyword) return;

  currentKeyword.value = keyword;
  searchInput.value = keyword;
  isLoading.value = true;
  searchResults.value = [];

  try {
    const response = await api.get<DefaultResponse<GlobalSearchResponseDto>>(
      `/api/hcadmin/global-search?q=${encodeURIComponent(keyword)}`
    );

    if (response.data?.results) {
      searchResults.value = response.data.results;
    }
  } catch (error) {
    console.error('Failed to fetch global search', error);
  } finally {
    isLoading.value = false;
  }
};

const triggerSearch = () => {
  if (searchInput.value.trim()) {
    router.push({ query: { ...route.query, q: searchInput.value.trim() } });
  }
};

const clearSearch = () => {
  searchInput.value = '';
};

const handleShowMore = (type: string) => {
  const routeName = entityConfigs[type]?.routeName;
  if (routeName) {
    router.push({ name: routeName });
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
    if (newQuery) {
      performGlobalSearch(newQuery as string);
    }
  }
);
</script>

<style scoped>
.search-page-container {
  background-color: #f8f9fa;
  min-height: 100vh;
}

.search-input-control {
  min-width: 280px;
}

/* Jarak 35px dari Header ke Tabs */
.search-header {
  margin-bottom: 35px !important;
}

/* Container Tabs dengan garis tipis di sepanjang baris */
.custom-filter-tabs {
  margin-bottom: 20px;
  gap: 1rem;
  white-space: nowrap;
  border-bottom: 1px solid #e5e7eb;
}

.tab-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  padding: 0.5rem 0.25rem 0.75rem 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #6e6e6e;
  user-select: none;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.tab-item:hover {
  color: #2b2b2b;
}

.tab-item.is-active {
  color: #1a1a1a;
  font-weight: 600;
}

/* Underline hitam untuk tab yang aktif */
.tab-item.is-active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #1a1a1a;
  border-radius: 2px 2px 0 0;
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #9e9e9e;
  color: #ffffff;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.1rem 0.5rem;
  min-width: 22px;
  height: 20px;
}

.tab-item.is-active .badge {
  background-color: #4a4a4a;
}

/* Card Section Styles */
.section-card {
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.dark-header {
  background-color: #525252;
  align-items: center;
  padding: 0.25rem 0.5rem;
}

.show-more-btn {
  text-decoration: none !important;
  font-size: 0.875rem;
}

.show-more-btn:hover {
  opacity: 0.8;
}

.is-clickable {
  pointer-events: auto;
  cursor: pointer;
}
</style>
