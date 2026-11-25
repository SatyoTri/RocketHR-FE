<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="employeeElementData"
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
              permission="employment.employee-element.edit"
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
              permission="employment.employee-element.delete"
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
import type { EmployeeElement } from './employee-element';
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
const isEmploymentDetail = computed(
  () => route.name === 'employment-employee-element'
);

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

const employeeElementData = ref<PageDto<EmployeeElement>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const { formatCurrencyRp } = useNumber();

const displayCurrency = (val?: number | null) => {
  if (val === null || val === undefined) return '-';
  return formatCurrencyRp(val);
};

const columns = computed<TableColumn<EmployeeElement>[]>(() => [
  {
    key: 'name',
    label: 'No',
    sortable: true,
    redirect: {
      routeName: isEmploymentDetail.value
        ? 'employment-employee-element-detail'
        : 'employee-element-detail',
      params: (row) =>
        isEmploymentDetail.value
          ? {
              id: String(route.params.id),
              employeeElementId: String(row.id),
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
    label: 'Payroll Period',
    sortable: true,
    field: (row) => row.payrollPeriod?.name,
    redirect: {
      routeName: 'payroll-period-detail',
      params: 'payrollPeriodId',
    },
  },
  {
    key: 'payrollElementId',
    label: 'Payroll Element',
    sortable: true,
    field: (row) => row.payrollElement?.name,
    redirect: {
      routeName: 'payroll-element-detail',
      params: 'payrollElementId',
    },
  },
  {
    key: 'processValue',
    label: 'Process Value',
    sortable: true,
    field: (row) => displayCurrency(row.processValue),
  },
  {
    key: 'valueResult',
    label: 'Value Result',
    sortable: true,
    field: (row) => displayCurrency(row.valueResult),
  },
]);

const handleEdit = (row: EmployeeElement) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-employee-element-edit'
      : 'employee-element-edit',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, employeeElementId: row.id }
      : { id: row.id },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: EmployeeElement) => {
  const isConfirmed = await confirm({
    title: 'Delete Employee Element',
    message: `Are you sure you want to delete employee element "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/employee-elements/${row.id}`);

    notify({
      type: 'success',
      message: 'Employee element deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Employee Element',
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
    const response = await paginationRequest<EmployeeElement>(
      '/api/hcadmin/employee-elements',
      tablePropsRequest
    );

    employeeElementData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: EmployeeElement) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-employee-element-detail'
      : 'employee-element-detail',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, employeeElementId: row.id }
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
