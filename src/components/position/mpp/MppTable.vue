<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="mppData"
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
              permission="position.mpp.edit"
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
              permission="position.mpp.delete"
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
import type { MPP } from './mpp'; // Sesuaikan path interface MPP Anda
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
  searchKeyword: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const mppData = ref<PageDto<MPP>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<MPP>[] = [
  { key: 'name', label: 'MPP Name', sortable: true },
  { key: 'type', label: 'Type', sortable: true },
  {
    key: 'companyOfficeName',
    label: 'Company Office',
    sortable: false,
    field: (row) => row.companyOffice?.name || '-',
    redirect: {
      routeName: 'work-location-detail', // Sesuaikan dengan nama route detail WorkLocation Anda
      params: (row) => ({
        id: row.companyOffice?.id,
      }),
    },
  },
  {
    key: 'positionGroupName',
    label: 'Position Group',
    sortable: false,
    field: (row) => row.positionGroup?.name || '-',
    redirect: {
      routeName: 'position-group-detail', // Sesuaikan dengan nama route detail PositionGroup Anda
      params: (row) => ({
        id: row.positionGroup?.id,
      }),
    },
  },
  {
    key: 'createdDate',
    label: 'Created Date',
    sortable: true,
    field: (row) =>
      row.createdDate ? useDateFormat(row.createdDate, 'DD MMMM YYYY') : '-',
  },
];

const handleEdit = (row: MPP) => {
  router.push({
    name: 'mpp-edit', // Sesuaikan dengan nama route edit MPP Anda
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: MPP) => {
  const isConfirmed = await confirm({
    title: 'Delete MPP',
    message: `Are you sure you want to delete MPP "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    // Sesuaikan dengan endpoint API delete MPP Anda
    await api.delete(`/api/hcadmin/mpps/${row.id}`);

    notify({
      type: 'success',
      message: 'MPP deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete MPP',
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

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<MPP>(
      '/api/hcadmin/mpps',
      tablePropsRequest
    );

    mppData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: MPP) => {
  router.push({
    name: 'mpp-detail',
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
