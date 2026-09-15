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

type BaseTableExpose = {
  requestServerInteraction(): void;
};

type ExecutedRowData = Record<string, any>;

const props = defineProps<{
  definitionId: string;
}>();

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

const dynamicColumns = computed<TableColumn<ExecutedRowData>[]>(() => {
  const content = reportExecutionData.value.content;

  if (!content || content.length === 0) {
    return [];
  }

  // Mengambil seluruh key dari record pertama
  const sampleRow = content[0];
  return Object.keys(sampleRow).map((key) => ({
    key: key,
    label: formatColumnLabel(key),
    sortable: true,
    field: (row: ExecutedRowData) => row[key] ?? '-',
  }));
});

/**
  Format label kolom agar lebih terbaca (camelCase / snake_case -> Title Case)
 */
const formatColumnLabel = (key: string): string => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
};

const onRequest = async (tableProps: TableRequestDto) => {
  if (!props.definitionId) return;

  loading.value = true;

  try {
    const response = await paginationRequest<ExecutedRowData>(
      `/api/hcadmin/report-definitions/${props.definitionId}/execute`,
      tableProps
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

// Re-fetch jika props definitionId berubah
watch(
  () => props.definitionId,
  (newId) => {
    if (newId) {
      refreshTable();
    }
  }
);

defineExpose({
  refreshTable,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
