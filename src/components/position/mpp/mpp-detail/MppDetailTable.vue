<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="mppDetailData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="info"
              light
              size="small"
              icon-left="fas fa-pen"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="position.mpp-detail.edit"
            >
              Edit
            </Button>

            <Button
              color="danger"
              light
              size="small"
              icon-left="fas fa-trash"
              data-testid="btn-delete"
              @click.stop="handleDelete(row)"
              permission="position.mpp-detail.delete"
            >
              Delete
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
import type { MppDetail } from './mpp-detail'; // Sesuaikan path interface MppDetail Anda
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useDateFormat } from '@/composables/useDateFormat';

const router = useRouter();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
  mppId?: string; // Optional: jika tabel ini difilter berdasarkan MPP tertentu
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const mppDetailData = ref<PageDto<MppDetail>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<MppDetail>[] = [
  { key: 'name', label: 'Detail Name', sortable: true },
  {
    key: 'mppName',
    label: 'MPP Name',
    sortable: false,
    field: (row) => row.mppName || '-',
  },
  {
    key: 'companyOfficeName',
    label: 'Company Office',
    sortable: false,
    field: (row) => row.companyOfficeName || '-',
  },
  { key: 'mppAwal', label: 'MPP Awal', sortable: true },
  { key: 'mppFinal', label: 'MPP Final', sortable: true },
  { key: 'mpeFinal', label: 'MPE Final', sortable: true },
  { key: 'mppAvailable', label: 'Available', sortable: true },
  {
    key: 'startDate',
    label: 'Start Date',
    sortable: true,
    field: (row) =>
      row.startDate ? useDateFormat(row.startDate, 'DD MMMM YYYY') : '-',
  },
  {
    key: 'endDate',
    label: 'End Date',
    sortable: true,
    field: (row) =>
      row.endDate ? useDateFormat(row.endDate, 'DD MMMM YYYY') : '-',
  },
];

const handleEdit = (row: MppDetail) => {
  router.push({
    name: 'mpp-details-edit', // Sesuaikan dengan nama route edit MPP Detail Anda
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: MppDetail) => {
  const isConfirmed = await confirm({
    title: 'Delete MPP Detail',
    message: `Are you sure you want to delete MPP Detail "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/mpp-details/${row.id}`);

    notify({
      type: 'success',
      message: 'MPP Detail deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete MPP Detail',
    });
    console.error(error);
  }
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }

  // Jika tabel ini ada di dalam halaman detail MPP utama dan butuh memfilter berdasarkan mppId
  if (props.mppId) {
    searchParams.append('mppId', props.mppId);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<MppDetail>(
      '/api/hcadmin/mpp-details',
      tablePropsRequest
    );

    mppDetailData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: MppDetail) => {
  router.push({
    name: 'mpp-details-view', // Sesuaikan dengan nama route detail/view MPP Detail Anda
    params: {
      id: row.id,
    },
  });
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
