<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="budgetMtdCoaData"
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
              permission="payroll.budget-mtd-coa.edit"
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
              permission="payroll.budget-mtd-coa.delete"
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
import type { BudgetMtdCoa } from './budget-mtd-coa';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useNumber } from '@/composables/number';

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

const budgetMtdCoaData = ref<PageDto<BudgetMtdCoa>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const { formatCurrency } = useNumber();

const columns: TableColumn<BudgetMtdCoa>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
  },
  {
    key: 'coa',
    label: 'COA',
    sortable: true,
  },
  {
    key: 'keterangan',
    label: 'Keterangan',
    sortable: true,
  },
  {
    key: 'budgetYear',
    label: 'Budget Year',
    sortable: true,
  },
  {
    key: 'july',
    label: 'July',
    sortable: true,
    field: (row) => formatCurrency(Number(row.july || 0)),
  },
  {
    key: 'august',
    label: 'August',
    sortable: true,
    field: (row) => formatCurrency(Number(row.august || 0)),
  },
  {
    key: 'september',
    label: 'September',
    sortable: true,
    field: (row) => formatCurrency(Number(row.september || 0)),
  },
  {
    key: 'october',
    label: 'October',
    sortable: true,
    field: (row) => formatCurrency(Number(row.october || 0)),
  },
  {
    key: 'november',
    label: 'November',
    sortable: true,
    field: (row) => formatCurrency(Number(row.november || 0)),
  },
  {
    key: 'december',
    label: 'December',
    sortable: true,
    field: (row) => formatCurrency(Number(row.december || 0)),
  },
  {
    key: 'total',
    label: 'Total',
    sortable: true,
    field: (row) => formatCurrency(Number(row.total || 0)),
  },
];

const handleEdit = (row: BudgetMtdCoa) => {
  router.push({
    name: 'budget-mtd-coa-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: BudgetMtdCoa) => {
  const isConfirmed = await confirm({
    title: 'Delete Budget MTD COA',
    message: `Are you sure you want to delete Budget MTD COA "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/budget-mtd-coa/${row.id}`);

    notify({
      type: 'success',
      message: 'Budget MTD COA deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Budget MTD COA',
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
    const response = await paginationRequest<BudgetMtdCoa>(
      '/api/hcadmin/budget-mtd-coa',
      tablePropsRequest
    );

    budgetMtdCoaData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: BudgetMtdCoa) => {
  router.push({
    name: 'budget-mtd-coa-detail',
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
