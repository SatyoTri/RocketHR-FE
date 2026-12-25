<template>
  <section>
    <ListPageToolbar
      v-model:search-keyword="searchKeyword"
      v-model:is-filter-open="isFilterOpen"
      :filter-summary="filterSummary"
      :last-refreshed-at="lastRefreshedAt"
      create-label="Add Certification"
      create-permission="employee.certification.create"
      delete-permission="employee.certification.delete"
      @search="triggerTableSearch"
      @refresh="triggerTableSearch"
      @create="goCreate"
      @delete="triggerBulkDelete"
    >
      <template #filter-popover>
        <CertificationFilter
          :open="isFilterOpen"
          :filters="certificationFilters"
          :employee-id="String(route.params.id)"
          @close="isFilterOpen = false"
          @apply="applyFilters"
          @clear="clearFilters"
        />
      </template>
    </ListPageToolbar>

    <CertificationTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
      :filters="certificationFilters"
      @refreshed="handleTableRefreshed"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { CertificationFilterValues } from '@/components/employee/certification/CertificationFilter.vue';
import CertificationTable from '@/components/employee/certification/CertificationTable.vue';
import CertificationFilter from '@/components/employee/certification/CertificationFilter.vue';
import ListPageToolbar from '@/components/~global/ListPageToolbar.vue';

const router = useRouter();
const route = useRoute();
const goCreate = () => router.push({ name: 'employee-certification-create' });

const searchKeyword = ref('');
const appliedSearchKeyword = ref('');
const isFilterOpen = ref(false);
const lastRefreshedAt = ref<number | null>(null);

const emptyCertificationFilters = (): CertificationFilterValues => ({
  name: [],
  type: [],
  principle: [],
  employeeName: [],
  employmentName: [],
});

const certificationFilters = ref<CertificationFilterValues>(
  emptyCertificationFilters()
);

const tableComponentRef = ref<InstanceType<typeof CertificationTable> | null>(
  null
);

const triggerTableSearch = () => {
  appliedSearchKeyword.value = searchKeyword.value.trim();
  tableComponentRef.value?.refreshTable();
};

const filterSummary = computed(() => {
  const filters = certificationFilters.value;
  const activeFilters = [
    ...(filters.name?.length ? ['Certification Name'] : []),
    ...(filters.type?.length ? ['Type'] : []),
    ...(filters.principle?.length ? ['Principle'] : []),
    ...(filters.employeeName?.length ? ['Employee Name'] : []),
    ...(filters.employmentName?.length ? ['Employee No'] : []),
    ...(appliedSearchKeyword.value ? ['Search'] : []),
  ];

  return activeFilters.length
    ? `Filtered by ${activeFilters.join(', ')}`
    : 'Filtered by All Certifications';
});

const triggerBulkDelete = () => {
  tableComponentRef.value?.handleBulkDelete();
};

const applyFilters = (filters: CertificationFilterValues) => {
  certificationFilters.value = filters;
  isFilterOpen.value = false;
};

const clearFilters = () => {
  certificationFilters.value = emptyCertificationFilters();
};

const handleTableRefreshed = (timestamp: number) => {
  lastRefreshedAt.value = timestamp;
};
</script>
