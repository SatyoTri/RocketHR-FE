<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="packageHeaderData"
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
              permission="payroll.package-header.edit"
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
              permission="payroll.package-header.delete"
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
import type { PackageHeader } from './package-header';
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

const packageHeaderData = ref<PageDto<PackageHeader>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<PackageHeader>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
  },
  {
    key: 'companyId',
    label: 'Company Name',
    sortable: true,
    field: (row) => row.company?.name,
    redirect: {
      routeName: 'company-detail',
      params: 'companyId',
    },
  },
  {
    key: 'salarySlipName',
    label: 'Salary Slip Name',
    sortable: true,
  },
  {
    key: 'isSeverenceType',
    label: 'Severance Type',
    sortable: true,
    field: (row) => (row.isSeverenceType ? 'Yes' : 'No'),
  },
  {
    key: 'runJamsostek',
    label: 'Run Jamsostek',
    sortable: true,
    field: (row) => (row.runJamsostek ? 'Yes' : 'No'),
  },
  {
    key: 'startDate',
    label: 'Start Date',
    sortable: true,
    field: (row) => useDateFormat(row.startDate, 'DD MMM YYYY'),
  },
  {
    key: 'endDate',
    label: 'End Date',
    sortable: true,
    field: (row) => useDateFormat(row.endDate, 'DD MMM YYYY'),
  },
];

const handleEdit = (row: PackageHeader) => {
  router.push({
    name: 'package-header-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: PackageHeader) => {
  const isConfirmed = await confirm({
    title: 'Delete Package Header',
    message: `Are you sure you want to delete Package Header "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/package-headers/${row.id}`);

    notify({
      type: 'success',
      message: 'Package Header deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Package Header',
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
    const response = await paginationRequest<PackageHeader>(
      '/api/hcadmin/package-headers',
      tablePropsRequest
    );

    packageHeaderData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: PackageHeader) => {
  router.push({
    name: 'package-header-detail',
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
