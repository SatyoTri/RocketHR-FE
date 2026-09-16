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
      <div class="box mb-4">
        <div
          class="is-flex is-justify-content-space-between is-align-items-center mb-3"
        >
          <h2 class="title is-6 mb-0">Dynamic Filters</h2>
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

        <div
          v-for="(condition, index) in request.filters.conditions"
          :key="index"
          class="is-flex is-align-items-center mb-2"
          style="gap: 12px"
        >
          <div style="flex: 2">
            <FilterSelect
              v-model="condition.fieldId"
              :url="`/api/hcadmin/reports/model-metadata/${request.dataSourceId}/filters`"
              label=""
              placeholder="Select field..."
              labelKey="label"
              valueKey="id"
              :searchable="true"
              @change="(fieldObj) => handleFieldChange(index, fieldObj)"
            />
          </div>

          <div style="flex: 1">
            <div class="control">
              <div
                class="select is-small is-fullwidth"
                :class="{ 'is-disabled': !condition.fieldId }"
              >
                <select
                  v-model="condition.operator"
                  :disabled="!condition.fieldId"
                >
                  <option :value="null" disabled>Operator...</option>
                  <option value="EQUALS">Equals (=)</option>
                  <option value="CONTAINS">Contains (LIKE)</option>
                  <option value="GT">Greater Than (>)</option>
                  <option value="LT">Less Than (<)</option>
                </select>
              </div>
            </div>
          </div>

          <div style="flex: 1">
            <input
              v-model="condition.value"
              class="input is-small"
              type="text"
              placeholder="Value..."
              :disabled="!condition.fieldId"
              @keyup.enter="applyFilters"
            />
          </div>

          <div>
            <button
              class="button is-danger is-small is-light"
              @click="removeCondition(index)"
            >
              <span class="icon is-small"><i class="fas fa-trash"></i></span>
            </button>
          </div>
        </div>

        <!-- Action Tambah & Terapkan Baris -->
        <div class="mt-3 is-flex is-align-items-center" style="gap: 8px">
          <button class="button is-small is-ghost" @click="addCondition">
            <span class="icon is-small"><i class="fas fa-plus"></i></span>
            <span>Add Condition</span>
          </button>

          <Button
            color="primary"
            size="small"
            icon-left="fas fa-filter"
            @click="applyFilters"
          >
            Apply Filters
          </Button>
        </div>
      </div>

      <ReportPreviewTable v-if="appliedPayload" :payload="appliedPayload" />

      <div v-else class="notification is-warning">
        Report preview data tidak ditemukan.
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
import FilterSelect from '@/components/~global/report/FilterSelect.vue';

import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

const router = useRouter();
const route = useRoute();
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const saving = ref(false);
const dataSourceIdFromQuery = route.query.dataSourceId?.toString() || '';

const basePayload = ref<ReportQueryPayload | null>(null);

const appliedPayload = ref<ReportQueryPayload | null>(null);

const request = ref({
  dataSourceId: dataSourceIdFromQuery,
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
      addCondition();
    }

    applyFilters();
  }
});

const applyFilters = () => {
  if (!basePayload.value) return;

  const validConditions = request.value.filters.conditions
    .filter(
      (c) => c.fieldId && c.operator && c.value !== null && c.value !== ''
    )
    .map((c) => ({
      fieldId: c.fieldId as string,
      path: c.path,
      operator: c.operator as any,
      value: c.value,
    }));

  appliedPayload.value = {
    ...basePayload.value,
    filters: {
      logicalOperator: request.value.filters.logicalOperator,
      conditions: validConditions,
    },
  } as ReportQueryPayload;
};

const addCondition = () => {
  request.value.filters.conditions.push({
    fieldId: null,
    path: null,
    operator: null,
    value: null,
  });
};

const removeCondition = (index: number) => {
  request.value.filters.conditions.splice(index, 1);
};

const handleFieldChange = (index: number, fieldObj: any) => {
  if (fieldObj) {
    request.value.filters.conditions[index].path = fieldObj.path || fieldObj.id;
    request.value.filters.conditions[index].operator = null;
    request.value.filters.conditions[index].value = null;
  }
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
</script>
