<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <p class="subtitle is-6 has-text-grey">Report Data</p>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item">
          <Button
            color="link"
            size="small"
            icon-left="fas fa-sync-alt"
            @click="triggerTableSearch"
          >
            Refresh Data
          </Button>
        </div>
      </div>
    </div>

    <div class="box mb-4">
      <div
        class="is-flex is-justify-content-space-between is-align-items-center mb-3"
      >
        <h2 class="title is-6 mb-0">Dynamic Filters</h2>
      </div>

      <div
        v-for="(condition, index) in request.filters.conditions"
        :key="index"
        class="is-flex is-align-items-center mb-2"
        style="gap: 12px"
      >
        <div style="flex: 1">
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
          <Dropdown
            v-model="condition.operator"
            :options="operatorOptions"
            label-key="label"
            value-key="value"
            placeholder="Operator..."
            :disabled="!condition.fieldId"
            :initial-label="getOperatorLabel(condition.operator)"
            @change="handleOperatorChange(index)"
          />
        </div>

        <div style="flex: 1" class="mb-1">
          <CompactField
            label=""
            v-model="condition.value"
            :placeholder="getValuePlaceholder(condition.operator)"
            :disabled="!condition.fieldId || isNullOperator(condition.operator)"
            column-class=""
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
import Dropdown from '@/components/~global/Dropdown.vue';
import CompactField from '@/components/~global/CompactField.vue'; // Pastikan path import CompactField sudah benar
import FilterSelect from '@/components/~global/report/FilterSelect.vue';
import ReportDefinitionTable from '@/components/report/report-definition/ReportDefinitionTable.vue';
import type { Report } from '@/components/report/report';
import { DefaultResponse } from '@/types/response';

const router = useRouter();
const route = useRoute();

const searchKeyword = ref('');
const dataSourceId = ref<string>('');
const isReady = ref(false);

const operatorOptions = [
  { label: 'Equals (=)', value: 'EQUALS' },
  { label: 'Not Equals (!=)', value: 'NOT_EQUALS' },
  { label: 'Contains (LIKE)', value: 'CONTAINS' },
  { label: 'Greater Than (>)', value: 'GT' },
  { label: 'Greater Than or Equal (>=)', value: 'GTE' },
  { label: 'Less Than (<)', value: 'LT' },
  { label: 'Less Than or Equal (<=)', value: 'LTE' },
  { label: 'In (IN)', value: 'IN' },
  { label: 'Not In (NOT IN)', value: 'NOT_IN' },
  { label: 'Is Null', value: 'IS_NULL' },
  { label: 'Is Not Null', value: 'IS_NOT_NULL' },
];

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

onMounted(async () => {
  if (reportId.value) {
    try {
      const reportData = await api.get<DefaultResponse<Report>>(
        `/api/hcadmin/reports/${reportId.value}`
      );

      if (reportData && reportData.data.dataSourceId) {
        dataSourceId.value = reportData.data.dataSourceId;
        request.value.dataSourceId = reportData.data.dataSourceId;
      }
    } catch (error) {
      console.error('Failed to fetch report detail:', error);
    } finally {
      isReady.value = true;
    }
  }
});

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

const handleOperatorChange = (index: number) => {
  // Jika operator diganti ke IS_NULL / IS_NOT_NULL, kosongkan valnya
  if (isNullOperator(request.value.filters.conditions[index].operator)) {
    request.value.filters.conditions[index].value = null;
  }
};

const isNullOperator = (operator: string | null) => {
  return operator === 'IS_NULL' || operator === 'IS_NOT_NULL';
};

const getOperatorLabel = (operatorValue: string | null) => {
  const found = operatorOptions.find((opt) => opt.value === operatorValue);
  return found ? found.label : '';
};

// Menyesuaikan placeholder CompactField berdasarkan operator yang dipilih
const getValuePlaceholder = (operator: string | null) => {
  if (operator === 'IN' || operator === 'NOT_IN') {
    return 'Value (pisahkan koma)...';
  }
  if (isNullOperator(operator)) {
    return 'Not required';
  }
  return 'Value...';
};

const applyFilters = () => {
  const validConditions = request.value.filters.conditions
    .filter((c) => {
      if (!c.fieldId || !c.operator) return false;
      if (isNullOperator(c.operator)) return true;
      return c.value !== null && c.value !== '';
    })
    .map((c) => {
      let processedValue = c.value;

      // Jika operator IN / NOT_IN dan valunya berupa string, ubah menjadi List/Array agar sesuai backend Java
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

  appliedFilters.value = validConditions;
  triggerTableSearch();
};

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
