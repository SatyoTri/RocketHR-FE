<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <p class="subtitle is-6 has-text-grey">Report Data</p>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item buttons">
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
            color="link"
            size="small"
            icon-left="fas fa-sync-alt"
            @click="triggerTableSearch"
          >
            Refresh Data
          </Button>

          <Button
            color="success"
            size="small"
            icon-left="fas fa-save"
            :loading="saving"
            @click="handleSaveReport"
          >
            Save Changes
          </Button>
        </div>
      </div>
    </div>

    <FilterReportDefinition
      v-if="isReady"
      :data-source-id="request.dataSourceId"
      v-model="request.filters.conditions"
      @apply="applyFilters"
    />

    <ReportDefinitionTable
      v-if="isReady"
      ref="tableComponentRef"
      :definition-id="reportId"
      :search-keyword="searchKeyword"
      :filters="appliedFilters"
    />

    <div class="mt-6 mb-4" v-if="isReady">
      <hr />
      <p class="subtitle is-6 has-text-grey">Export History / My Downloads</p>
    </div>

    <ReportExportTable
      v-if="isReady"
      ref="exportTableRef"
      :report-id="reportId"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { api } from '@/boot/axios';

import Button from '@/components/~global/Button.vue';
import ReportDefinitionTable from '@/components/report/report-definition/ReportDefinitionTable.vue';
import type { Report } from '@/components/report/report';
import { DefaultResponse } from '@/types/response';

import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import FilterReportDefinition from '@/components/report/report-definition/FilterReportDefinition.vue';
import { ExportTriggerResponse } from '@/components/report/report-definition/report-definition';
import ReportExportTable from '@/components/report/report-export/ReportExportTable.vue';

interface ReportDefinitionData {
  reportId?: string;
  version?: string;
  definitionJson?: string;
}

const router = useRouter();
const route = useRoute();
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const searchKeyword = ref('');
const dataSourceId = ref<string>('');
const isReady = ref(false);
const saving = ref(false);
const exporting = ref(false);

const reportId = computed<string>(() => {
  return (route.params.id as string) || '';
});

const tableComponentRef = ref<any | null>(null);

const appliedFilters = ref<Array<any>>([]);

const request = ref({
  dataSourceId: '',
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

const appliedPayload = computed(() => {
  return {
    dataSourceId: request.value.dataSourceId,
    filters: {
      logicalOperator: request.value.filters.logicalOperator,
      conditions: appliedFilters.value,
    },
  };
});

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};

const detectValueType = (c: any): 'TEXT' | 'DATE' => {
  if (c.valueType === 'DATE' || c.valueType === 'TEXT') {
    return c.valueType;
  }

  if (typeof c.value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(c.value)) {
    return 'DATE';
  }

  if (typeof c.value === 'number' && c.value > 100000000000) {
    return 'DATE';
  }

  const fieldLower = c.fieldId?.toLowerCase() || '';
  const pathLower = c.path?.toLowerCase() || '';
  if (fieldLower.includes('date') || pathLower.includes('date')) {
    return 'DATE';
  }

  return 'TEXT';
};

const applyFilters = () => {
  const validConditions = request.value.filters.conditions
    .filter((c) => {
      if (!c.fieldId || !c.operator) return false;
      if (isNullOperator(c.operator)) return true;
      return c.value !== null && c.value !== '' && c.value !== undefined;
    })
    .map((c) => {
      let processedValue = c.value;

      if (c.valueType === 'DATE' && typeof processedValue === 'number') {
        const d = new Date(processedValue);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');

        processedValue = `${year}-${month}-${day}`;
      }

      if (
        (c.operator === 'IN' || c.operator === 'NOT_IN') &&
        typeof processedValue === 'string'
      ) {
        processedValue = processedValue
          .split(',')
          .map((item: string) => item.trim());
      }

      return {
        fieldId: c.fieldId as string,
        path: c.path,
        operator: c.operator as string,
        value: isNullOperator(c.operator) ? null : processedValue,
      };
    });

  appliedFilters.value = validConditions;
};

const loadReportData = async (id: string) => {
  if (!id) return;

  isReady.value = false;

  dataSourceId.value = '';
  request.value.dataSourceId = '';
  request.value.filters.conditions = [];
  appliedFilters.value = [];

  try {
    const reportData = await api.get<DefaultResponse<Report>>(
      `/api/hcadmin/reports/${id}`
    );

    if (reportData?.data?.dataSourceId) {
      dataSourceId.value = reportData.data.dataSourceId;
      request.value.dataSourceId = reportData.data.dataSourceId;
    }

    const definitionRes = await api.get<DefaultResponse<ReportDefinitionData>>(
      `/api/hcadmin/report-definitions/${id}`
    );

    if (definitionRes?.data?.definitionJson) {
      const parsedDefinition = JSON.parse(definitionRes.data.definitionJson);

      if (parsedDefinition.filters?.conditions) {
        const rawConditions = parsedDefinition.filters.conditions || [];

        const formattedConditions = rawConditions.map((c: any) => {
          const parsedValue =
            (c.operator === 'IN' || c.operator === 'NOT_IN') &&
            Array.isArray(c.value)
              ? c.value.join(', ')
              : c.value;

          return {
            fieldId: c.fieldId || null,
            path: c.path || null,
            operator: c.operator || null,
            valueType: detectValueType({ ...c, value: parsedValue }),
            value: parsedValue,
          };
        });

        request.value.filters.conditions = formattedConditions;
        applyFilters();
      }
    }
  } catch (error) {
    console.error('Failed to load report definition:', error);
  } finally {
    isReady.value = true;
  }
};

onMounted(() => {
  if (reportId.value) {
    loadReportData(reportId.value);
  }
});

watch(
  () => route.params.id,
  (newId) => {
    if (newId) {
      loadReportData(newId as string);
    }
  }
);

const isNullOperator = (operator: string | null) => {
  return operator === 'IS_NULL' || operator === 'IS_NOT_NULL';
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
  const targetReportId =
    route.query.reportId?.toString() || reportId.value || '';

  try {
    const payload = {
      reportId: targetReportId || `REP_${Date.now()}`,
      version: '1.0',
      definitionJson: JSON.stringify(appliedPayload.value),
      needSync: true,
    };

    const idParam = route.params.id as string;

    await api.patch(
      `/api/hcadmin/report-definitions/${idParam}/filters`,
      payload
    );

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

const exportTableRef = ref<any | null>(null);

const handleExportExcel = async () => {
  applyFilters();

  if (!reportId.value) {
    notify({
      type: 'warning',
      message: 'The report ID could not be found. Please try again.',
    });
    return;
  }

  exporting.value = true;

  try {
    await api.post<ExportTriggerResponse>(
      `/api/hcadmin/export-reports/report-definitions/${reportId.value}`,
      appliedFilters.value
    );

    exportTableRef.value?.refreshTable();

    notify({
      type: 'success',
      message:
        'Your Excel export has been started successfully. You can track its progress in Export History.',
    });
  } catch (error) {
    console.error('Failed to trigger export:', error);

    notify({
      type: 'error',
      message:
        'We couldn’t start the Excel export. Please try again in a moment.',
    });
  } finally {
    exporting.value = false;
  }
};
</script>
