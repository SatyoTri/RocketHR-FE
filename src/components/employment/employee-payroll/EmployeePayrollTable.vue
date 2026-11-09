<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="employeePayrollData"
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
              permission="employment.employee-payroll.edit"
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
              permission="employment.employee-payroll.delete"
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
import type { EmployeePayroll } from './employee-payroll';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRoute, useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';

const router = useRouter();
const route = useRoute();
const isEmploymentDetail = computed(
  () => route.name === 'employment-employee-payroll'
);

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
  employmentId?: string;
  filterIds?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const employeePayrollData = ref<PageDto<EmployeePayroll>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns = computed<TableColumn<EmployeePayroll>[]>(() => [
  {
    key: 'name',
    label: 'No',
    sortable: true,
    redirect: {
      routeName: isEmploymentDetail.value
        ? 'employment-employee-payroll-detail'
        : 'employee-payroll-detail',
      params: (row) =>
        isEmploymentDetail.value
          ? {
              id: String(route.params.id),
              employeePayrollId: String(row.id),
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
    key: 'bankTransferType',
    label: 'Bank Transfer Type',
    sortable: true,
  },
  {
    key: 'bankId',
    label: 'Bank Name',
    sortable: true,
    field: (row) => row.bank?.name,
    redirect: {
      routeName: 'bank-detail',
      params: 'bankId',
    },
  },
  {
    key: 'bankAccount',
    label: 'Bank Account',
    sortable: true,
  },
]);

const handleEdit = (row: EmployeePayroll) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-employee-payroll-edit'
      : 'employee-payroll-edit',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, employeePayrollId: row.id }
      : { id: row.id },
  });
};

const handleDetail = (row: EmployeePayroll) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-employee-payroll-detail'
      : 'employee-payroll-detail',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, employeePayrollId: row.id }
      : { id: row.id },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: EmployeePayroll) => {
  const isConfirmed = await confirm({
    title: 'Delete Employee Payroll',
    message: `Are you sure you want to delete employee payroll for "${row.accountName}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/employee-payrolls/${row.id}`);

    notify({
      type: 'success',
      message: 'Employee payroll deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Employee Payroll',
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

  if (props.filterIds) {
    searchParams.append('ids', props.filterIds);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<EmployeePayroll>(
      '/api/hcadmin/employee-payrolls',
      tablePropsRequest
    );

    employeePayrollData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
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
