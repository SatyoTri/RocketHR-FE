<template>
  <section class="retry-keycloak-table">
    <BaseTable
      ref="tableRef"
      v-model:pagination="pagination"
      :columns="columns"
      :data="retryData"
      :loading="loading"
      :has-actions="true"
      :selectable="false"
      @request="onRequest"
    >
      <template #cell-status="{ value }">
        <span class="retry-status-badge">
          <span class="retry-status-dot"></span>
          <span>{{ value || 'Error' }}</span>
        </span>
      </template>

      <template #actions="{ row }">
        <Button
          color="danger"
          size="small"
          class="retry-action-btn"
          :icon-left-component="Refresh"
          :loading="retryingId === row.id"
          permission="employee.employee-list.create"
          @click.stop="handleRetry(row)"
        >
          Retry
        </Button>
      </template>
    </BaseTable>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Refresh } from '@iconoir/vue';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import type { DefaultResponse } from '@/types/response';
import type {
  PageDto,
  PaginationDto,
  TableColumn,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';
import type { ApplicantRetryKeycloak } from './ApplicantNotGenerated';
import type { KeycloakSyncResponse } from './applicant-detail/applicant';

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
}>();

const { notify } = useNotify();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(true);
const retryingId = ref<string | null>(null);

const pagination = ref<PaginationDto>({
  sortBy: 'syncDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const retryData = ref<PageDto<ApplicantRetryKeycloak>>({
  content: [],
  pageNumber: 0,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: true,
});

const columns: TableColumn<ApplicantRetryKeycloak>[] = [
  {
    key: 'applicantNo',
    label: 'Applicant',
    sortable: true,
    width: '140px',
  },
  {
    key: 'fullName',
    label: 'Full Name',
    sortable: true,
    width: '240px',
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    width: '140px',
  },
  {
    key: 'errorLog',
    label: 'Error Log',
    sortable: true,
    truncate: true,
    maxLines: 2,
    showTooltip: true,
  },
];

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();
  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<ApplicantRetryKeycloak>(
      '/api/hcadmin/irc-applicants/retry-keycloak',
      tablePropsRequest
    );
    retryData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch retry keycloak applicants', error);
  } finally {
    loading.value = false;
  }
};

const handleRetry = async (row: ApplicantRetryKeycloak) => {
  if (!row.id) return;

  retryingId.value = row.id;

  try {
    const response = await api.post<DefaultResponse<KeycloakSyncResponse>>(
      `/api/hcadmin/irc-applicants/${row.id}/retry-keycloak`
    );

    if (response.data.keycloakSynced) {
      notify({
        type: 'success',
        message: `Akun HCEazy ${
          response.data.username || row.applicantNo || ''
        } berhasil dibuat.`,
      });
    } else {
      notify({
        type: 'error',
        message: response.data.message || 'Gagal create akun HCEazy.',
      });
    }

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error?.message || 'Gagal retry create akun HCEazy.',
    });
  } finally {
    retryingId.value = null;
  }
};

const refreshTable = () => {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
};

defineExpose({ refreshTable });

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>

<style scoped>
.retry-keycloak-table :deep(.table tbody tr.custom-table-row) {
  background-color: #fef2f2;
}

.retry-keycloak-table :deep(.table tbody tr.custom-table-row:hover) {
  background-color: #fee2e2;
}

.retry-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.2rem 0.65rem;
  border-radius: 6px;
  border: 1px solid #f87171;
  background-color: #ffffff;
  color: #dc2626;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.25;
}

.retry-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #dc2626;
  flex-shrink: 0;
}

.retry-action-btn {
  background-color: #ef4444;
  border-color: #ef4444;
  color: #ffffff;
}

.retry-action-btn:hover {
  background-color: #dc2626;
  border-color: #dc2626;
  color: #ffffff;
}
</style>
