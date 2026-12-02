<template>
  <section>
    <div class="level mb-3">
      <div class="level-left"></div>
      <div class="level-right">
        <div class="level-item">
          <Button
            color="white"
            size="small"
            :icon-left-component="Refresh"
            :loading="loading"
            @click="refreshTable"
          >
            Refresh Status
          </Button>
        </div>
      </div>
    </div>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="exportReportData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
      >
        <template #cell-status="{ row }">
          <span
            class="tag"
            :class="{
              'is-success': row.status === 'COMPLETED',
              'is-warning':
                row.status === 'PENDING' || row.status === 'IN_PROGRESS',
              'is-danger': row.status === 'FAILED',
            }"
          >
            {{ row.status }}
          </span>
        </template>

        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              v-if="row.status === 'COMPLETED' && row.downloadUrl"
              color="primary"
              light
              size="small"
              icon-left="fas fa-download"
              data-testid="btn-download"
              @click.stop="handleDownload(row)"
            >
              Download
            </Button>

            <Button
              v-if="row.status === 'FAILED'"
              color="danger"
              light
              size="small"
              icon-left="fas fa-exclamation-circle"
              data-testid="btn-error"
              @click.stop="showError(row)"
            >
              Error Info
            </Button>
          </div>
        </template>
      </BaseTable>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useNotify } from '@/composables/notify';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { ExportReport } from './report-export';
import { formatDateID, useDateFormat } from '@/composables/useDateFormat';
import { api } from '@/boot/axios';
import { Refresh } from '@iconoir/vue';

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
  reportId: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);
const { notify } = useNotify();

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const exportReportData = ref<PageDto<ExportReport>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<ExportReport>[] = [
  {
    key: 'status',
    label: 'Status',
    sortable: true,
  },
  {
    key: 'completedAt',
    label: 'Completion Time',
    sortable: true,
    field: (row) => useDateFormat(row.completedAt, 'YYYY-MM-DD HH:mm'),
  },
];

const handleDownload = async (row: ExportReport) => {
  if (!row.downloadUrl) return;

  try {
    notify({
      type: 'info',
      message: 'Your report is being downloaded...',
    });

    const downloadEndpoint = `/api/storage/${row.downloadUrl}`;

    const response = await api.get<Blob>(downloadEndpoint, {
      responseType: 'blob',
    });

    const url = window.URL.createObjectURL(response);

    const link = document.createElement('a');
    link.href = url;

    const fileName = row.downloadUrl.split('/').pop() || 'report.xlsx';

    link.setAttribute('download', fileName);

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(url);

    notify({
      type: 'success',
      message: 'Your report has been downloaded successfully.',
    });
  } catch (error) {
    console.error('Download failed:', error);

    notify({
      type: 'error',
      message: 'We couldn’t download your report. Please try again.',
    });
  }
};

const showError = (row: ExportReport) => {
  notify({
    type: 'error',
    message: row.errorMessage || 'Unknown error occurred during export.',
  });
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }

  if (props.reportId) {
    searchParams.append('reportId', props.reportId);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<ExportReport>(
      '/api/hcadmin/export-reports',
      tablePropsRequest
    );

    exportReportData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch export reports', error);
    notify({
      type: 'error',
      message: 'Failed to load export history',
    });
  } finally {
    loading.value = false;
  }
};

const refreshTable = () => {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
};

defineExpose({
  refreshTable,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
