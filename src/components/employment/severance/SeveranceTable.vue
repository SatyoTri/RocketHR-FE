<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="severanceData"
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
              permission="employment.severance.edit"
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
              permission="employment.severance.delete"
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
import { ref, onMounted, computed } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import type { Severance } from './severance';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRoute, useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useNumber } from '@/composables/number';

const router = useRouter();
const route = useRoute();
const isEmploymentDetail = computed(() => route.name === 'employment-severance');

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
  employmentId?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const severanceData = ref<PageDto<Severance>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const { formatCurrency } = useNumber();

const columns = computed<TableColumn<Severance>[]>(() => [
  {
    key: 'name',
    label: 'Severance Code',
    sortable: true,
    redirect: {
      routeName: isEmploymentDetail.value
        ? 'employment-severance-detail'
        : 'severance-detail',
      params: (row) =>
        isEmploymentDetail.value
          ? {
              id: String(route.params.id),
              severanceId: String(row.id),
            }
          : { id: String(row.id) },
    },
  },
  {
    key: 'employmentId',
    label: 'Employee No',
    sortable: true,
    field: (row) => row.employment?.name,
    redirect: {
      routeName: 'employment-detail',
      params: 'employmentId',
    },
  },
  {
    key: 'pelunasanCap',
    label: 'Pelunasan CAP',
    sortable: true,
    field: (row) => formatCurrency(Number(row.pelunasanCap || 0)),
  },
  {
    key: 'pelunasanHandphone',
    label: 'Pelunasan Handphone',
    sortable: true,
    field: (row) => formatCurrency(Number(row.pelunasanHandphone || 0)),
  },
  {
    key: 'pelunasanMap',
    label: 'Pelunasan MAP',
    sortable: true,
    field: (row) => formatCurrency(Number(row.pelunasanMap || 0)),
  },
  {
    key: 'iuranDplk',
    label: 'Iuran DPLK',
    sortable: true,
    field: (row) => formatCurrency(Number(row.iuranDplk || 0)),
  },
  {
    key: 'pinjamanKaryawan',
    label: 'Pinjaman Karyawan',
    sortable: true,
    field: (row) => formatCurrency(Number(row.pinjamanKaryawan || 0)),
  },
  {
    key: 'lunasMp',
    label: 'Lunas MOP',
    sortable: true,
    field: (row) => formatCurrency(Number(row.lunasMop || 0)),
  },
  {
    key: 'keterangan',
    label: 'Keterangan',
    sortable: true,
  },
  {
    key: 'pic1',
    label: 'Pic 1',
    sortable: true,
  },
  {
    key: 'pic2',
    label: 'Pic 2',
    sortable: true,
  },
  {
    key: 'pic3',
    label: 'Pic 3',
    sortable: true,
  },
]);

const handleEdit = (row: Severance) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-severance-edit'
      : 'severance-edit',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, severanceId: row.id }
      : { id: row.id },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: Severance) => {
  const isConfirmed = await confirm({
    title: 'Delete Severance',
    message: `Are you sure you want to delete Severance "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/severances/${row.id}`);

    notify({
      type: 'success',
      message: 'Severance deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Severance',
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

  if (props.employmentId) {
    searchParams.append('employmentId', props.employmentId);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<Severance>(
      '/api/hcadmin/severances',
      tablePropsRequest
    );

    severanceData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: Severance) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-severance-detail'
      : 'severance-detail',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, severanceId: row.id }
      : { id: row.id },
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
