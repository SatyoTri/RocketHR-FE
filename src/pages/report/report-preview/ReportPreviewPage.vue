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
      <FilterReportDefinition
        v-model="request.filters.conditions"
        :dataSourceId="request.dataSourceId"
        @apply="applyFilters"
      >
        <template #actions>
          <div class="is-flex is-align-items-center">
            <Button
              color="info"
              size="small"
              icon-left="fas fa-file-excel"
              :loading="exporting"
              @click="handleExportExcel"
            >
              Export Excel
            </Button>

            <Button
              color="secondary"
              size="small"
              icon-left="fas fa-save"
              :loading="saving"
              @click="handleSaveReport"
              class="ml-2"
            >
              Save Report
            </Button>
          </div>
        </template>
      </FilterReportDefinition>

      <!-- Preview Table -->
      <ReportPreviewTable v-if="appliedPayload" :payload="appliedPayload" />
      <div v-else class="notification is-warning">
        Report preview data tidak ditemukan.
      </div>

      <div class="mt-6 box">
        <h2 class="title is-6 mb-3 has-text-grey">
          Export History / My Downloads
        </h2>
        <ReportExportTable ref="exportTableRef" :report-id="reportId" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import type { ReportQueryPayload } from '@/components/report/report-preview/ReportPreview';
import ReportPreviewTable from '@/components/report/report-preview/ReportPreviewTable.vue';
import BackButton from '@/components/~global/BackButton.vue';
import Button from '@/components/~global/Button.vue';
import FilterReportDefinition from '@/components/report/report-definition/FilterReportDefinition.vue';

import ExportReportTable from '@/components/report/ExportReportTable.vue';

import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import ReportExportTable from '@/components/report/report-export/ReportExportTable.vue';

const router = useRouter();
const route = useRoute();
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const saving = ref(false);
const exporting = ref(false);
const dataSourceIdFromQuery = route.query.dataSourceId?.toString() || '';
const reportId = route.query.reportId?.toString() || '';

const basePayload = ref<ReportQueryPayload | null>(null);
const appliedPayload = ref<ReportQueryPayload | null>(null);

const exportTableRef = ref<InstanceType<typeof ExportReportTable> | null>(null);

const request = ref({
  dataSourceId: dataSourceIdFromQuery,
  filters: {
    logicalOperator: 'AND',
    conditions: [] as Array<{
      fieldId: string | null;
      path: string | null;
      operator: string | null;
      valueType?: 'TEXT' | 'DATE';
      value: any;
    }>,
  },
});

onMounted(() => {
  const state = window.history.state;
  const rawPayload = state?.reportPayload;
  let parsedPayload: ReportQueryPayload | null = null;

  if (rawPayload) {
    parsedPayload =
      typeof rawPayload === 'object' ? rawPayload : JSON.parse(rawPayload);
  }

  if (parsedPayload) {
    basePayload.value = parsedPayload;

    if (parsedPayload.filters && parsedPayload.filters.conditions?.length > 0) {
      request.value.filters = JSON.parse(JSON.stringify(parsedPayload.filters));
    } else {
      request.value.filters.conditions.push({
        fieldId: null,
        path: null,
        operator: null,
        valueType: 'TEXT',
        value: null,
      });
    }

    applyFilters();
  }
});

const applyFilters = () => {
  if (!basePayload.value) return;

  const validConditions = request.value.filters.conditions
    .filter(
      (c) =>
        c.fieldId &&
        c.operator &&
        (c.operator.includes('NULL') || (c.value !== null && c.value !== ''))
    )
    .map((c) => {
      let finalValue = c.value;

      if (c.valueType === 'DATE' && typeof finalValue === 'number') {
        const d = new Date(finalValue);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');

        finalValue = `${year}-${month}-${day}`;
      }

      return {
        fieldId: c.fieldId as string,
        path: c.path,
        operator: c.operator as any,
        value: finalValue,
      };
    });

  appliedPayload.value = {
    ...basePayload.value,
    filters: {
      logicalOperator: request.value.filters.logicalOperator,
      conditions: validConditions,
    },
  } as ReportQueryPayload;
};

const handleSaveReport = async () => {
  applyFilters();

  if (!appliedPayload.value) return;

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

  try {
    const payload = {
      reportId: reportId || `REP_${Date.now()}`,
      version: '1.0',
      definitionJson: JSON.stringify(appliedPayload.value),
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
    notify({ type: 'error', message: 'Failed to save report definition.' });
  } finally {
    saving.value = false;
  }
};

const handleExportExcel = async () => {
  applyFilters();

  const reportIdFromQuery = route.query.reportId?.toString() || null;

  const exportPayload = {
    ...appliedPayload.value,
    reportId: reportIdFromQuery,
  };

  if (!appliedPayload.value || !request.value.dataSourceId) {
    notify({
      type: 'warning',
      message: 'Data Source atau payload tidak ditemukan',
    });
    return;
  }

  exporting.value = true;
  try {
    const response = await api.post(
      `/api/hcadmin/export-reports/${request.value.dataSourceId}`,
      exportPayload
    );

    notify({
      type: 'success',
      message:
        'Proses generate Excel telah masuk antrean. Anda dapat melihat statusnya di tabel bawah.',
    });

    if (exportTableRef.value) {
      exportTableRef.value.refreshTable();
    }
  } catch (error) {
    console.error('Failed to trigger background export:', error);
    notify({
      type: 'error',
      message: 'Gagal mengirim permintaan export Excel.',
    });
  } finally {
    exporting.value = false;
  }
};
</script>
