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

    <!-- Render Filter setelah data fetching selesai -->
    <FilterReportDefinition
      v-if="isReady"
      :data-source-id="request.dataSourceId"
      v-model="request.filters.conditions"
      @apply="applyFilters"
    />

    <ReportDefinitionTable
      ref="tableComponentRef"
      :definition-id="reportId"
      :search-keyword="searchKeyword"
      :filters="appliedFilters"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { api } from '@/boot/axios';

import Button from '@/components/~global/Button.vue';
import ReportDefinitionTable from '@/components/report/report-definition/ReportDefinitionTable.vue';
import type { Report } from '@/components/report/report';
import { DefaultResponse } from '@/types/response';

import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import FilterReportDefinition from '@/components/report/report-definition/FilterReportDefinition.vue';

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

const reportId = computed<string>(() => {
  return (route.params.id as string) || '';
});

const tableComponentRef = ref<InstanceType<
  typeof ReportDefinitionTable
> | null>(null);

const appliedFilters = ref<Array<any>>([]);

const request = ref({
  dataSourceId: '',
  filters: {
    logicalOperator: 'AND',
    conditions: [] as Array<{
      fieldId: string | null;
      path: string | null;
      operator: string | null;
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

onMounted(async () => {
  if (!reportId.value) return;

  try {
    const reportData = await api.get<DefaultResponse<Report>>(
      `/api/hcadmin/reports/${reportId.value}`
    );

    if (reportData?.data?.dataSourceId) {
      dataSourceId.value = reportData.data.dataSourceId;
      request.value.dataSourceId = reportData.data.dataSourceId;
    }

    const definitionRes = await api.get<DefaultResponse<ReportDefinitionData>>(
      `/api/hcadmin/report-definitions/${reportId.value}`
    );

    if (definitionRes?.data?.definitionJson) {
      const parsedDefinition = JSON.parse(definitionRes.data.definitionJson);

      if (parsedDefinition.filters?.conditions) {
        const rawConditions = parsedDefinition.filters.conditions || [];

        const formattedConditions = rawConditions.map((c: any) => ({
          fieldId: c.fieldId || null,
          path: c.path || null,
          operator: c.operator || null,
          value:
            (c.operator === 'IN' || c.operator === 'NOT_IN') &&
            Array.isArray(c.value)
              ? c.value.join(', ')
              : c.value,
        }));

        request.value.filters.conditions = formattedConditions;

        applyFilters();
      }
    }
  } catch (error) {
    console.error('Failed to load report definition:', error);
  } finally {
    isReady.value = true;
  }
});

const isNullOperator = (operator: string | null) => {
  return operator === 'IS_NULL' || operator === 'IS_NOT_NULL';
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

      if (
        (c.operator === 'IN' || c.operator === 'NOT_IN') &&
        typeof c.value === 'string'
      ) {
        processedValue = c.value.split(',').map((item: string) => item.trim());
      }

      return {
        fieldId: c.fieldId as string,
        path: c.path,
        operator: c.operator as string,
        value: isNullOperator(c.operator) ? null : processedValue,
      };
    });

  // Jika kondisi dihapus semua, appliedFilters bernilai []
  appliedFilters.value = validConditions;

  // Trigger fetch ke tabel dengan membawa array kosong []
  triggerTableSearch();
};

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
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
</script>
