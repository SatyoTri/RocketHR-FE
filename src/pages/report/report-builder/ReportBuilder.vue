<template>
  <div class="report-builder">
    <header
      class="report-builder-header px-4 py-3 is-flex is-justify-content-space-between is-align-items-center"
    >
      <div class="header-left">
        <h1 class="title is-6 mb-0">Report Builder</h1>
      </div>
    </header>

    <div class="report-builder-content">
      <ReportBuilderCanvas v-model="selectedFields" @preview="handlePreview" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router';

import ReportBuilderCanvas from '@/components/report/report-builder/ReportBuilderCanvas.vue';

import type { ReportQueryPayload } from '@/components/report/report-preview/ReportPreview';
import { useReportBuilderStore } from '@/stores/report/report-builder';

import { storeToRefs } from 'pinia';

const route = useRoute();
const router = useRouter();

const reportBuilderStore = useReportBuilderStore();

const { selectedFields } = storeToRefs(reportBuilderStore);

const handlePreview = () => {
  if (!selectedFields.value.length) {
    return;
  }

  const dataSourceId = route.query.dataSourceId?.toString() || '';

  if (!dataSourceId) {
    console.warn('Data source tidak ditemukan');

    return;
  }

  const payload: ReportQueryPayload = {
    dataSourceId,
    fields: selectedFields.value.map((field) => {
      const isRelation = field.source === 'relation';

      return {
        fieldId: field.fieldId,

        path: field.path,

        alias: field.label,

        dataType: field.dataType,

        source: isRelation ? 'relation' : 'field',

        relation: isRelation
          ? {
              id: field.relationId || '',

              path: field.relationPath || '',

              targetEntity: field.targetEntity || '',
            }
          : null,
      };
    }),

    filters: {
      logicalOperator: 'AND',

      conditions: [],
    },

    sorts: [],
    pagination: {
      page: 0,
      size: 10,
    },
  };

  const reportId = route.query.id?.toString() || '';
  router.push({
    name: 'report-preview',
    query: {
      reportId: reportId,
      dataSourceId: dataSourceId,
    },
    state: {
      reportPayload: JSON.stringify(payload),
    },
  });
};

onBeforeRouteLeave((to, from, next) => {
  if (to.name !== 'report-preview') {
    reportBuilderStore.clear();
  }

  next();
});
</script>

<style scoped>
.report-builder {
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 52px);
  background-color: #f7f8fa;
}

.report-builder-header {
  background-color: #ffffff;
  border-bottom: 1px solid #e8eaed;
  min-height: 52px;
}

.report-builder-content {
  flex: 1;
}
</style>
