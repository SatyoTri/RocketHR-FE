<template>
  <section>
    <div class="mb-4">
      <h5 class="title text-h3 mb-0">Applicant List</h5>
    </div>

    <BaseTabs
      :tabs="tabs"
      :active-tab="activeTab"
      @change="handleTabChange"
    />

    <div class="level mb-4">
      <div class="level-left"></div>
      <div class="level-right">
        <div class="level-item">
          <SearchInput v-model="searchKeyword" @search="refreshActiveTable" />
        </div>
        <div class="level-item">
          <Button
            size="small"
            :icon-left-component="Refresh"
            aria-label="Refresh applicants"
            @click="refreshActiveTable"
          >
            Refresh
          </Button>
        </div>
      </div>
    </div>

    <ApplicantNotGeneratedTable
      v-if="activeTab === 'applicant'"
      ref="applicantTableRef"
      :search-keyword="searchKeyword"
    />

    <ApplicantRetryKeycloakTable
      v-else
      ref="retryTableRef"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { List, Refresh, RefreshCircle } from '@iconoir/vue';
import Button from '@/components/~global/Button.vue';
import BaseTabs from '@/components/~global/BaseTabs.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import ApplicantNotGeneratedTable from '@/components/employee/generate-employee/ApplicantNotGeneratedTable.vue';
import ApplicantRetryKeycloakTable from '@/components/employee/generate-employee/ApplicantRetryKeycloakTable.vue';
import type { TabItem } from '@/config/detail-tabs/types';

type ApplicantTabId = 'applicant' | 'retry-generate';

const route = useRoute();
const router = useRouter();

const resolveTabFromQuery = (tab: unknown): ApplicantTabId =>
  tab === 'retry-generate' ? 'retry-generate' : 'applicant';

const activeTab = ref<ApplicantTabId>(resolveTabFromQuery(route.query.tab));
const searchKeyword = ref('');

const tabs: TabItem[] = [
  {
    id: 'applicant',
    label: 'Applicant',
    iconComponent: List,
  },
  {
    id: 'retry-generate',
    label: 'Retry Generate',
    iconComponent: RefreshCircle,
  },
];

const applicantTableRef = ref<InstanceType<
  typeof ApplicantNotGeneratedTable
> | null>(null);

const retryTableRef = ref<InstanceType<
  typeof ApplicantRetryKeycloakTable
> | null>(null);

const handleTabChange = (tab: TabItem) => {
  const nextTab = resolveTabFromQuery(tab.id);
  if (activeTab.value === nextTab) return;

  activeTab.value = nextTab;
  searchKeyword.value = '';
  router.replace({
    query:
      nextTab === 'retry-generate'
        ? { ...route.query, tab: 'retry-generate' }
        : { ...route.query, tab: undefined },
  });
};

const refreshActiveTable = () => {
  if (activeTab.value === 'applicant') {
    applicantTableRef.value?.refreshTable();
  } else {
    retryTableRef.value?.refreshTable();
  }
};

watch(
  () => route.query.tab,
  (tab) => {
    activeTab.value = resolveTabFromQuery(tab);
  }
);
</script>
