<template>
  <div class="report-preview">
    <!-- Header -->
    <header
      class="report-preview-header px-4 py-3 is-flex is-align-items-center"
    >
      <h1 class="title is-6 mb-0">Report Preview</h1>
    </header>

    <!-- Content -->
    <div class="report-preview-content p-4">
      <ReportPreviewTable v-if="reportPayload" :payload="reportPayload" />

      <div v-else class="notification is-warning">
        Report preview data tidak ditemukan.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import type { ReportQueryPayload } from '@/components/report/report-preview/ReportPreview';
import ReportPreviewTable from '@/components/report/report-preview/ReportPreviewTable.vue';

const reportPayload = computed<ReportQueryPayload | null>(() => {
  const state = window.history.state;

  const rawPayload = state?.reportPayload;

  if (!rawPayload) {
    return null;
  }

  /**
   * Jika state sudah berupa object,
   * langsung gunakan.
   *
   * Ini membuat component lebih fleksibel
   * jika nanti state tidak lagi di-stringify.
   */
  if (typeof rawPayload === 'object') {
    return rawPayload as ReportQueryPayload;
  }

  /**
   * Current implementation:
   *
   * reportPayload = JSON.stringify(payload)
   */
  if (typeof rawPayload === 'string') {
    try {
      const parsed = JSON.parse(rawPayload);

      return parsed as ReportQueryPayload;
    } catch (error) {
      console.error('Invalid report payload', error);

      return null;
    }
  }

  return null;
});
</script>

<style scoped>
.report-preview {
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 52px);
  background-color: #f7f8fa;
}

.report-preview-header {
  background-color: #ffffff;
  border-bottom: 1px solid #e8eaed;
  min-height: 52px;
}

.report-preview-content {
  flex: 1;
}
</style>
