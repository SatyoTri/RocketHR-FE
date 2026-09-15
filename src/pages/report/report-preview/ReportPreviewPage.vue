<template>
  <div
    class="is-flex is-flex-direction-column is-fullheight has-background-light"
  >
    <header
      class="is-flex is-align-items-center px-4 py-3 has-background-white"
      style="min-height: 52px; border-bottom: 1px solid #e8eaed"
    >
      <BackButton />
      <h1 class="title is-6 mb-0">Report Preview</h1>
    </header>

    <div class="is-flex-grow-1 p-4">
      <div
        class="is-flex is-justify-content-flex-end is-align-items-center mb-4"
        style="gap: 8px"
      >
        <Button color="light" size="small"> Filter </Button>

        <Button
          color="link"
          size="small"
          icon-left="fas fa-save"
          :loading="saving"
          @click="handleSaveReport"
        >
          Save Report
        </Button>
      </div>

      <ReportPreviewTable v-if="reportPayload" :payload="reportPayload" />

      <div v-else class="notification is-warning">
        Report preview data tidak ditemukan.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import type { ReportQueryPayload } from '@/components/report/report-preview/ReportPreview';
import ReportPreviewTable from '@/components/report/report-preview/ReportPreviewTable.vue';
import BackButton from '@/components/~global/BackButton.vue';
import Button from '@/components/~global/Button.vue';

import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

const router = useRouter();
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const route = useRoute();
const saving = ref(false);

const reportPayload = computed<ReportQueryPayload | null>(() => {
  const state = window.history.state;
  const rawPayload = state?.reportPayload;

  if (!rawPayload) {
    return null;
  }

  if (typeof rawPayload === 'object') {
    return rawPayload as ReportQueryPayload;
  }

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

const handleSaveReport = async () => {
  if (!reportPayload.value) return;

  const ok = await confirm({
    title: 'Save Report Definition',
    message:
      'Do you want to save this report configuration as a new report definition?',
    confirmText: 'Save',
    type: 'is-link',
  });

  if (!ok) return;

  saving.value = true;
  const reportId = route.query.reportId?.toString() || '';
  // const folder
  try {
    const payload = {
      reportId: reportId || `REP_${Date.now()}`,
      version: '1.0',
      definitionJson: JSON.stringify(reportPayload.value),
      needSync: true,
    };

    await api.post('/api/hcadmin/report-definitions', payload);

    notify({
      type: 'success',
      message: 'Report definition saved successfully.',
    });

    router.back();
  } catch (error) {
    console.error('Failed to save report definition', error);
    notify({
      type: 'error',
      message: 'Failed to save report definition.',
    });
  } finally {
    saving.value = false;
  }
};
</script>
