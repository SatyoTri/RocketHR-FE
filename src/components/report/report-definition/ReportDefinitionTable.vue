<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="dynamicColumns"
        :data="reportExecutionData"
        :loading="loading"
        :has-actions="false"
        @request="onRequest"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';
import BaseTable from '@/components/~global/BaseTable.vue';
import { useDateFormat } from '@/composables/useDateFormat';

import { useNumber } from '@/composables/number';

const { formatAmount } = useNumber();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

type ExecutedRowData = Record<string, any>;

const props = defineProps<{
  definitionId: string;
  filters?: Array<Record<string, any>>;
  searchKeyword?: string;
}>();

console.log(props.filters);

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: '',
  descending: false,
  page: 1,
  rowsPerPage: 10,
});

const reportExecutionData = ref<PageDto<ExecutedRowData>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const isDateValue = (val: unknown): boolean => {
  if (!val) return false;
  if (val instanceof Date) return true;
  if (typeof val === 'string') {
    const isIsoString = /^\d{4}-\d{2}-\d{2}/.test(val);
    if (isIsoString && !isNaN(Date.parse(val))) return true;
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

const isCurrencyKey = (key: string): boolean => {
  const lowerKey = key.toLowerCase();
  const keywords = [
    'pay',
    'salary',
    'amount',
    'price',
    'total',
    'cost',
    'fee',
    'allowance',
    'income',
    'deduction',
  ];
  return keywords.some((kw) => lowerKey.includes(kw));
};

const dynamicColumns = computed<TableColumn<ExecutedRowData>[]>(() => {
  const content = reportExecutionData.value.content;
  if (!content || content.length === 0) return [];

  const sampleRow = content[0];
  return Object.keys(sampleRow).map((key) => ({
    key: key,
    label: formatColumnLabel(key),
    sortable: true,
    field: (row: ExecutedRowData) => {
      const rawValue = row[key];

      if (rawValue === null || rawValue === undefined || rawValue === '') {
        return '-';
      }

      if (isDateValue(rawValue)) {
        return useDateFormat(rawValue as string | number | Date, 'DD MMM YYYY');
      }

      if (isCurrencyKey(key) && isNumericValue(rawValue)) {
        return formatAmount(Number(rawValue));
      }

      return rawValue;
    },
  }));
});

const formatColumnLabel = (key: string): string => {
  const parts = key.split('.');
  let selectedParts = parts.length > 2 ? parts.slice(-2) : parts.slice(-1);
  return selectedParts
    .join(' ')
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const onRequest = async (tableProps: TableRequestDto) => {
  if (!props.definitionId) return;

  loading.value = true;

  try {
    const currentParams = tableProps.params || new URLSearchParams();

    if (props.filters && props.filters.length > 0) {
      currentParams.set('filters', JSON.stringify(props.filters));
    } else {
      currentParams.delete('filters');
    }

    const modifiedTableProps: TableRequestDto = {
      ...tableProps,
      params: currentParams,
    };

    const response = await paginationRequest<ExecutedRowData>(
      `/api/hcadmin/report-definitions/${props.definitionId}/execute`,
      modifiedTableProps
    );

    reportExecutionData.value = response.data;
  } catch (error) {
    console.error('Failed to execute report definition data', error);
  } finally {
    loading.value = false;
  }
};

const refreshTable = () => {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
};

watch(
  () => props.definitionId,
  (newId) => {
    if (newId) refreshTable();
  }
);

defineExpose({
  refreshTable,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
