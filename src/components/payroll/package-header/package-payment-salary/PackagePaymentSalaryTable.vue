<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="packagePaymentSalaryData"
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
              permission="payroll.package-payment-salary.edit"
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
              permission="payroll.package-payment-salary.delete"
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
import type { PackagePaymentSalary } from './package-payment-salary'; // Sesuaikan path import interface-nya
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useNumber } from '@/composables/number';
import { useDateFormat } from '@/composables/useDateFormat';

const router = useRouter();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
  packageHeaderId?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const packagePaymentSalaryData = ref<PageDto<PackagePaymentSalary>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const { formatAmount } = useNumber();

const columns: TableColumn<PackagePaymentSalary>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
  },
  {
    key: 'packageHeaderId',
    label: 'Package Header',
    sortable: true,
    field: (row) => row.packageHeader?.name,
    redirect: {
      routeName: 'package-header-detail',
      params: 'packageHeaderId',
    },
  },
  {
    key: 'letterNo',
    label: 'Letter No',
    sortable: true,
  },
  {
    key: 'numberEmployee',
    label: 'Number of Employees',
    sortable: true,
    // field: (row) => f(Number(row.numberEmployee || 0)),
  },
  {
    key: 'paymentAmount',
    label: 'Payment Amount',
    sortable: true,
    field: (row) => formatAmount(Number(row.paymentAmount || 0)),
  },
  {
    key: 'period',
    label: 'Period',
    sortable: true,
    field: (row) => useDateFormat(row.period, 'DD MM YYY'),
  },
];

const getQueryParams = () => {
  const query: Record<string, string> = {};

  if (props.packageHeaderId) {
    query.packageHeaderId = props.packageHeaderId;
  }

  return Object.keys(query).length > 0 ? query : undefined;
};

const handleEdit = (row: PackagePaymentSalary) => {
  router.push({
    name: 'package-payment-salary-edit',
    params: {
      id: row.id,
    },
    query: getQueryParams(),
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: PackagePaymentSalary) => {
  const isConfirmed = await confirm({
    title: 'Delete Package Payment Salary',
    message: `Are you sure you want to delete Package Payment Salary "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/package-payment-salaries/${row.id}`);

    notify({
      type: 'success',
      message: 'Package Payment Salary deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Package Payment Salary',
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

  if (props.packageHeaderId) {
    searchParams.append('packageHeaderId', props.packageHeaderId);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<PackagePaymentSalary>(
      '/api/hcadmin/package-payment-salaries',
      tablePropsRequest
    );

    packagePaymentSalaryData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: PackagePaymentSalary) => {
  router.push({
    name: 'package-payment-salary-detail',
    params: {
      id: row.id,
    },
    query: getQueryParams(),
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
