<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="monthToDateHeaderData"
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
              permission="employment.month-to-date-header.edit"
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
              permission="employment.month-to-date-header.delete"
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
import type { MonthToDateHeader } from './month-to-date-header';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRoute, useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useNumber } from '@/composables/number';
import { useDateFormat } from '@/composables/useDateFormat';

const router = useRouter();
const route = useRoute();
const isEmploymentDetail = computed(
  () => route.name === 'employment-month-to-date-header'
);

const { formatAmount } = useNumber();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
  employmentId?: string;
  payrollPeriodId?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const monthToDateHeaderData = ref<PageDto<MonthToDateHeader>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns = computed<TableColumn<MonthToDateHeader>[]>(() => [
  {
    key: 'name',
    label: 'MTD Header ID',
    sortable: true,
    redirect: {
      routeName: isEmploymentDetail.value
        ? 'employment-month-to-date-header-detail'
        : 'month-to-date-header-detail',
      params: (row) =>
        isEmploymentDetail.value
          ? {
              id: String(route.params.id),
              monthToDateHeaderId: String(row.id),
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
    key: 'payrollPeriodId',
    label: 'Payroll Name',
    sortable: true,
    field: (row) => row.payrollPeriod?.name || '',
    redirect: {
      routeName: 'payroll-period-detail',
      params: 'payrollPeriodId',
    },
  },
  {
    key: 'packageHeaderId',
    label: 'Package Header',
    sortable: true,
    field: (row) => row.packageHeader?.name || '',
    redirect: {
      routeName: 'payroll-package-header-detail',
      params: 'packageHeaderId',
    },
  },
  {
    key: 'periodDate',
    label: 'Period Date',
    sortable: true,
    field: (row) => useDateFormat(row.periodDate, 'DD MMM YYYY'),
  },
  {
    key: 'organizationId',
    label: 'Organization',
    sortable: true,
    field: (row) => row.organization?.name || '',
    redirect: {
      routeName: 'position-organization-detail',
      params: 'organizationId',
    },
  },
  {
    key: 'costCenterId',
    label: 'Cost Center',
    sortable: true,
    field: (row) => row.costCenter?.name || '',
    redirect: {
      routeName: 'position-cost-center-detail',
      params: 'costCenterId',
    },
  },
  {
    key: 'jobTitleId',
    label: 'Job Title',
    sortable: true,
    field: (row) => row.jobTitle?.name || '',
    redirect: {
      routeName: 'position-job-title-detail',
      params: 'jobTitleId',
    },
  },
  {
    key: 'positionId',
    label: 'Position Name',
    sortable: true,
    field: (row) => row.position?.name || '',
    redirect: {
      routeName: 'position-position-detail',
      params: 'positionId',
    },
  },
  {
    key: 'positionLevelId',
    label: 'Position Level',
    sortable: true,
    field: (row) => row.positionLevel?.name || '',
    redirect: {
      routeName: 'position-position-detail',
      params: 'positionId',
    },
  },
  {
    key: 'taxGross',
    label: 'Tax Gross',
    sortable: true,
    field: (row) => formatAmount(row.taxGross || 0),
  },
  {
    key: 'taxAllowance',
    label: 'Tax Allowance',
    sortable: true,
    field: (row) => formatAmount(row.taxAllowance || 0),
  },
  {
    key: 'regNetIncome',
    label: 'RegNet Income',
    sortable: true,
    field: (row) => formatAmount(row.regnetIncome || 0),
  },
  {
    key: 'takeHomePay',
    label: 'Take Home Pay',
    sortable: true,
    field: (row) => formatAmount(row.takeHomePay || 0),
  },
]);

const handleEdit = (row: MonthToDateHeader) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-month-to-date-header-edit'
      : 'month-to-date-header-edit',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, monthToDateHeaderId: row.id }
      : { id: row.id },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: MonthToDateHeader) => {
  const isConfirmed = await confirm({
    title: 'Delete Month To Date Header',
    message: `Are you sure you want to delete month to date header "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/month-to-date-headers/${row.id}`);

    notify({
      type: 'success',
      message: 'Month to date header deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Month To Date Header',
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

  if (props.payrollPeriodId) {
    searchParams.append('payrollPeriodId', props.payrollPeriodId);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<MonthToDateHeader>(
      '/api/hcadmin/month-to-date-headers',
      tablePropsRequest
    );

    monthToDateHeaderData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: MonthToDateHeader) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-month-to-date-header-detail'
      : 'month-to-date-header-detail',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, monthToDateHeaderId: row.id }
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
