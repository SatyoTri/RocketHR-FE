<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="budgetMtdBranchData"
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
              permission="payroll.budget-mtd-branch.edit"
              @click.stop="handleEdit(row)"
            >
              Edit
            </Button>

            <Button
              color="danger"
              light
              size="small"
              icon-left="fas fa-trash"
              data-testid="btn-delete"
              permission="payroll.budget-mtd-branch.delete"
              @click.stop="handleDelete(row)"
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
import { useRouter } from 'vue-router';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import type { BudgetMtdBranch } from './budget-mtd-branch';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useNumber } from '@/composables/number';

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
}>();

const router = useRouter();
const { formatCurrency } = useNumber();
const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const budgetMtdBranchData = ref<PageDto<BudgetMtdBranch>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<BudgetMtdBranch>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
  },
  {
    key: 'budgetYear',
    label: 'Budget Year',
    sortable: true,
  },
  {
    key: 'costCenterDept',
    label: 'Cost Center Dept',
    sortable: true,
  },
  {
    key: 'costCenterLoc',
    label: 'Cost Center Loc',
    sortable: true,
  },
  {
    key: 'regional',
    label: 'Regional',
    sortable: true,
  },
  {
    key: 'organizationGroup',
    label: 'Org Group',
    sortable: true,
  },
  {
    key: 'totalSalary',
    label: 'Total Salary',
    sortable: true,
    field: (row) => formatCurrency(Number(row.totalSalary || 0)),
  },
  {
    key: 'totalAllowance',
    label: 'Total Allowance',
    sortable: true,
    field: (row) => formatCurrency(Number(row.totalAllowance || 0)),
  },
  {
    key: 'totalHealthInsurance',
    label: 'Total Health Insurance',
    sortable: true,
    field: (row) => formatCurrency(Number(row.totalHealthInsurance || 0)),
  },
  {
    key: 'totalBonus',
    label: 'Total Bonus',
    sortable: true,
    field: (row) => formatCurrency(Number(row.totalBonus || 0)),
  },
  {
    key: 'totalThr',
    label: 'Total THR',
    sortable: true,
    field: (row) => formatCurrency(Number(row.totalThr || 0)),
  },
  {
    key: 'keterangan',
    label: 'Keterangan',
    sortable: true,
  },
];

const handleEdit = (row: BudgetMtdBranch) => {
  router.push({
    name: 'budget-mtd-branch-edit',
    params: {
      id: row.id,
    },
  });
};

const handleDetail = (row: BudgetMtdBranch) => {
  router.push({
    name: 'budget-mtd-branch-detail',
    params: {
      id: row.id,
    },
  });
};

const handleDelete = async (row: BudgetMtdBranch) => {
  const isConfirmed = await confirm({
    title: 'Delete Budget MTD Branch',
    message: `Are you sure you want to delete Budget MTD Branch "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/budget-mtd-branch/${row.id}`);

    notify({
      type: 'success',
      message: 'Budget MTD Branch deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Budget MTD Branch',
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
    const response = await paginationRequest<BudgetMtdBranch>(
      '/api/hcadmin/budget-mtd-branch',
      tablePropsRequest
    );

    budgetMtdBranchData.value = response.data;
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
