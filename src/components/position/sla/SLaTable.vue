<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="slaData"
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
              permission="position.sla.edit"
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
              permission="position.sla.delete"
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
import type { Sla } from './sla'; // Pastikan path ini sesuai dengan file interface Sla Anda
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';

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
  sortBy: 'createdDate', // Sesuaikan jika entity SLA menggunakan field sorting default yang berbeda
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const slaData = ref<PageDto<Sla>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

// Kolom disesuaikan dengan interface Sla
const columns: TableColumn<Sla>[] = [
  { key: 'code', label: 'Code', sortable: true },
  { key: 'positionLevel', label: 'Position Level', sortable: true },
  { key: 'manpowerLevel', label: 'Manpower Level', sortable: true },
  { key: 'sla', label: 'SLA', sortable: true },
  { key: 'slaExtend', label: 'SLA Extend', sortable: true },
  { key: 'isEligbleAttendance', label: 'Eligible Attendance', sortable: true },
];

const handleEdit = (row: Sla) => {
  router.push({
    name: 'sla-edit', // Pastikan nama route ini sudah terdaftar di Vue Router
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: Sla) => {
  const isConfirmed = await confirm({
    title: 'Delete SLA',
    message: 'Are you sure you want to delete this SLA?',
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    // Pastikan endpoint API ini sesuai dengan backend Anda
    await api.delete(`/api/hcadmin/slas/${row.id}`);

    notify({
      type: 'success',
      message: 'SLA deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete SLA',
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
    const response = await paginationRequest<Sla>(
      '/api/hcadmin/slas',
      tablePropsRequest
    );

    slaData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: Sla) => {
  router.push({
    name: 'sla-detail',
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
