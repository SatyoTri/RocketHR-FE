<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { ReportField } from '../../../components/report/report-builder/report-builder';
import ReportBuilderCanvas from '@/components/report/report-builder/ReportBuilderCanvas.vue';

const route = useRoute();
const router = useRouter();
const selectedFields = ref<ReportField[]>([]);

const handlePreview = () => {
  if (!selectedFields.value.length) return;

  const dataSourceId = route.query.dataSourceId?.toString() || '';

  const payload = {
    dataSourceId,
    fields: selectedFields.value.map((field) => ({
      columnName: field.columnName,
      tableName: field.tableName,
      relation: field.relation || null,
      alias: field.label,
      dataType: field.dataType,
    })),
    filters: [],
    sorts: [],
    page: 0,
    size: 10,
  };

  router.push({
    path: 'test-test',
    state: { reportPayload: JSON.stringify(payload) },
  });
};
</script>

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
