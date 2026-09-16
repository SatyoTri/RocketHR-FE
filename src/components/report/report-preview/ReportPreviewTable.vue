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

import type { ReportQueryPayload } from './ReportPreview';

type PreviewRow = Record<string, unknown>;

type BaseTableExpose = {
  requestServerInteraction(): void;
};

interface BackendResponse<T> {
  statusCode: number;
  status: string;
  message: string;
  data: T;
}

interface ReportSort {
  fieldId: string;
  path: string;
  direction: 'ASC' | 'DESC';
}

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

const getRowValue = (
  row: PreviewRow,
  field: ReportQueryPayload['fields'][number]
): unknown => {
  const fieldId = field.fieldId;
  const path = field.path;
  const alias = field.alias;

  if (fieldId && Object.prototype.hasOwnProperty.call(row, fieldId)) {
    return row[fieldId];
  }

  if (path && Object.prototype.hasOwnProperty.call(row, path)) {
    return row[path];
  }

  if (alias && Object.prototype.hasOwnProperty.call(row, alias)) {
    return row[alias];
  }

  return '-';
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
