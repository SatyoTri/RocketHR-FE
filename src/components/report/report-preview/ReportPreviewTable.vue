<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="reportData"
        :loading="loading"
        :has-actions="false"
        @request="onRequest"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';

import BaseTable from '@/components/~global/BaseTable.vue';
import { api } from '@/boot/axios';

import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';

import type {
  BackendResponse,
  ReportQueryPayload,
  ReportSort,
} from './ReportPreview';
import { useDateFormat } from '@/composables/useDateFormat';

type PreviewRow = Record<string, unknown>;

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  payload: ReportQueryPayload;
}>();

const tableRef = ref<BaseTableExpose | null>(null);

const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: '',
  descending: false,
  page: 1,
  rowsPerPage: props.payload.pagination.size || 10,
});

const reportData = ref<PageDto<PreviewRow>>({
  content: [],
  pageNumber: 0,
  pageSize: props.payload.pagination.size || 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

import { useNumber } from '@/composables/number';

const { formatAmount } = useNumber();

watch(
  () => props.payload,
  () => {
    pagination.value.page = 1;
    tableRef.value?.requestServerInteraction();
  },
  { deep: true }
);

const getFieldKey = (field: ReportQueryPayload['fields'][number]): string => {
  return field.fieldId;
};

const isDateValue = (val: unknown): boolean => {
  if (!val) return false;

  if (val instanceof Date) return true;

  if (typeof val == 'string') {
    const isIsoString = /^\d{4}-\d{2}-\d{2}/.test(val);
    if (isIsoString && !isNaN(Date.parse(val))) {
      return true;
    }
  }

  if (typeof val === 'number' && val > 100000000000) {
    return !isNaN(new Date(val).getTime());
  }
  return false;
};

const isNumericValue = (val: unknown): boolean => {
  if (typeof val === 'number') return !isNaN(val);
  if (typeof val === 'string') {
    const parsed = Number(val);
    return !isNaN(parsed) && val.trim() !== '';
  }
  return false;
};

const isCurrencyField = (
  field: ReportQueryPayload['fields'][number],
  key: string
): boolean => {
  const type = field.dataType?.toLowerCase() || '';
  const fieldKey = key.toLowerCase();

  if (
    type.includes('money') ||
    type.includes('currency') ||
    type.includes('amount') ||
    type.includes('double') ||
    type.includes('decimal')
  ) {
    return true;
  }

  const currencyKeywords = [
    'pay',
    'salary',
    'amount',
    'price',
    'total',
    'cost',
    'fee',
    'allowance',
  ];
  return currencyKeywords.some((keyword) => fieldKey.includes(keyword));
};

const getRowValue = (
  row: PreviewRow,
  field: ReportQueryPayload['fields'][number]
): unknown => {
  const fieldId = field.fieldId;
  const path = field.path;
  const alias = field.alias;

  let rawValue: unknown = '-';

  if (fieldId && Object.prototype.hasOwnProperty.call(row, fieldId)) {
    rawValue = row[fieldId];
  } else if (path && Object.prototype.hasOwnProperty.call(row, path)) {
    rawValue = row[path];
  } else if (alias && Object.prototype.hasOwnProperty.call(row, alias)) {
    rawValue = row[alias];
  }

  if (rawValue === null || rawValue === undefined || rawValue === '') {
    return '-';
  }

  const isDateField =
    field.dataType?.toLowerCase().includes('date') ||
    field.dataType?.toLowerCase().includes('timestamp');

  if (isDateField || isDateValue(rawValue)) {
    return useDateFormat(rawValue as string | number | Date, 'DD MMM YYYY');
  }

  const key = fieldId || path || alias || '';
  if (isCurrencyField(field, key) && isNumericValue(rawValue)) {
    return formatAmount(Number(rawValue));
  }

  return rawValue;
};

const columns = computed<TableColumn<PreviewRow>[]>(() => {
  return props.payload.fields.map((field) => {
    const key = getFieldKey(field);

    return {
      key,
      label: field.alias || field.path,
      sortable: false,
      field: (row) => getRowValue(row, field),
    };
  });
});

const buildSorts = (tableProps: TableRequestDto): ReportSort[] => {
  if (!tableProps.pagination.sortBy) {
    return props.payload.sorts || [];
  }

  const sortFieldId = tableProps.pagination.sortBy;
  const field = props.payload.fields.find(
    (item) => item.fieldId === sortFieldId
  );

  if (!field) {
    return props.payload.sorts || [];
  }

  return [
    {
      fieldId: field.fieldId,
      path: field.path,
      direction: tableProps.pagination.descending ? 'DESC' : 'ASC',
    },
  ];
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  try {
    const page = tableProps.pagination.page - 1;
    const size = tableProps.pagination.rowsPerPage;

    const payload: ReportQueryPayload = {
      ...props.payload,
      pagination: {
        page,
        size,
      },
      sorts: buildSorts(tableProps),
    };

    const response = await api.post<BackendResponse<PageDto<PreviewRow>>>(
      '/api/hcadmin/reports/preview',
      payload
    );

    const responseBody = response.data;
    const pageData = responseBody;
    if (!pageData) {
      console.warn('Invalid report preview response', responseBody);
      return;
    }

    reportData.value = pageData;
    pagination.value.page = pageData.pageNumber + 1;
    pagination.value.rowsPerPage = pageData.pageSize;
  } catch (error) {
    console.error('Failed to fetch report preview', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
