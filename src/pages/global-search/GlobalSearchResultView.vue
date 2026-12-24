<template>
  <div class="min-h-screen bg-canvas px-6 py-6 sm:px-8">
    <div class="mx-auto max-w-[1400px] space-y-6">
      <!-- Header Section (Title & Search Bar) -->
      <div
        class="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 shadow-card md:flex-row md:items-center"
      >
        <div class="flex items-center gap-3">
          <BackButton size="small" />
          <div>
            <h1 class="font-display text-xl font-bold tracking-tight text-brand-primary">
              Search Results
            </h1>
            <p class="mt-0.5 text-xs text-ink-muted">
              Showing results for
              <strong class="font-semibold text-ink-primary">"{{ currentKeyword }}"</strong>
            </p>
          </div>
        </div>

        <div class="w-full md:w-96">
          <SearchInput
            v-model="searchInput"
            placeholder="Search across all modules..."
            @search="triggerSearch"
          />
        </div>
      </div>

      <!-- Underline Category Tabs -->
      <div
        v-if="!isLoading && searchResults.length > 0"
        class="flex items-center gap-6 overflow-x-auto border-b border-border"
      >
        <button
          type="button"
          class="inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-1 pb-2.5 pt-1 text-xs transition-all -mb-px"
          :class="
            selectedCategory === 'ALL'
              ? 'border-brand-action font-bold text-brand-action'
              : 'border-transparent font-medium text-ink-muted hover:border-border-strong hover:text-ink-primary'
          "
          @click="selectedCategory = 'ALL'"
        >
          <span>All</span>
          <span
            class="inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums"
            :class="
              selectedCategory === 'ALL'
                ? 'bg-brand-primary text-white'
                : 'bg-surface-subtle text-ink-muted'
            "
          >
            {{ totalAllResults }}
          </span>
        </button>

        <button
          v-for="section in searchResults"
          :key="section.type"
          type="button"
          class="inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-1 pb-2.5 pt-1 text-xs transition-all -mb-px"
          :class="
            selectedCategory === section.type
              ? 'border-brand-action font-bold text-brand-action'
              : 'border-transparent font-medium text-ink-muted hover:border-border-strong hover:text-ink-primary'
          "
          @click="selectedCategory = section.type"
        >
          <span>{{ section.title }}</span>
          <span
            class="inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums"
            :class="
              selectedCategory === section.type
                ? 'bg-brand-primary text-white'
                : 'bg-surface-subtle text-ink-muted'
            "
          >
            {{ section.count }}
          </span>
        </button>
      </div>

      <!-- Loading State -->
      <div
        v-if="isLoading"
        class="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface py-16 shadow-card"
      >
        <i class="fas fa-circle-notch fa-spin text-2xl text-brand-primary"></i>
        <p class="text-xs font-medium text-ink-muted">Searching globally...</p>
      </div>

      <!-- Empty State -->
      <div
        v-else-if="!isLoading && filteredSections.length === 0"
        class="rounded-2xl border border-border bg-surface shadow-card"
      >
        <EmptyState
          title="No Results Found"
          :description="`No results found across all modules for &quot;${currentKeyword}&quot;.`"
        />
      </div>

      <!-- Results Section Cards -->
      <div v-else class="space-y-6">
        <div
          v-for="section in filteredSections"
          :key="section.type"
          class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
        >
          <!-- Corporate Navy Card Header -->
          <header
            class="flex items-center justify-between bg-brand-primary px-5 py-3.5 text-white"
          >
            <div class="flex items-center gap-2.5">
              <span
                class="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/12 text-xs text-brand-accent"
              >
                <i class="fas fa-list"></i>
              </span>
              <h2 class="font-display text-sm font-bold text-white">
                {{ section.title }}
              </h2>
              <span
                class="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white"
              >
                {{ section.count }}
              </span>
            </div>

            <button
              v-if="entityConfigs[section.type]?.routeName"
              type="button"
              class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/12 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/22"
              @click="handleShowMore(section.type)"
            >
              <span>Open table</span>
              <i class="fas fa-arrow-right text-[10px]"></i>
            </button>
          </header>

          <!-- Card Body Content -->
          <div class="p-4">
            <component
              :is="entityConfigs[section.type]?.component"
              v-if="entityConfigs[section.type]?.component"
              :filter-ids="getFilterIds(section.data)"
            />

            <!-- Fallback Table -->
            <div v-else class="overflow-x-auto">
              <table class="w-full border-collapse text-left text-sm">
                <thead>
                  <tr class="border-b border-border bg-surface-subtle">
                    <th class="px-4 py-3 text-xs font-bold text-ink-primary">Name</th>
                    <th class="px-4 py-3 text-xs font-bold text-ink-primary">ID</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-border/70">
                  <tr
                    v-for="(item, index) in section.data"
                    :key="`${item.id}-${index}`"
                    class="transition-colors hover:bg-canvas/70"
                  >
                    <td class="px-4 py-3 font-medium text-ink-primary">
                      {{ item.name || item.employeeNo || item.letterNo || '-' }}
                    </td>
                    <td class="px-4 py-3 text-xs text-ink-muted">{{ item.id }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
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
import SearchInput from '@/components/~global/SearchInput.vue';
import EmptyState from '@/components/~global/error/EmptyState.vue';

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
