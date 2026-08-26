<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="elementValueCodeData"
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
              permission="payroll.element-value-code.edit"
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
              permission="payroll.element-value-code.delete"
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
import type { ElementValueCode } from './element-value-code';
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

const elementValueCodeData = ref<PageDto<ElementValueCode>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const { formatAmount } = useNumber();

const columns: TableColumn<ElementValueCode>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
  },
  {
    key: 'recordType',
    label: 'Record Type',
    sortable: true,
  },
  {
    key: 'payrollElementId',
    label: 'Element Name',
    sortable: true,
    field: (row) => row.payrollElement?.name,
    redirect: {
      routeName: 'payroll-element-detail',
      params: 'payrollElementId',
    },
  },
  {
    key: 'workLocationId',
    label: 'Work Location Name',
    sortable: true,
    field: (row) => row.workLocation?.name,
    redirect: {
      routeName: 'work-location-detail',
      params: 'workLocationId',
    },
  },
  {
    key: 'assignmentType',
    label: 'Assignment Type',
    sortable: true,
  },
  {
    key: 'positionLevel',
    label: 'Position Level',
    sortable: true,
  },
  {
    key: 'employeeStatus',
    label: 'Employee Status',
    sortable: true,
  },
  {
    key: 'componentValue',
    label: 'Component Value',
    sortable: true,
    field: (row) => formatAmount(Number(row.componentValue || 0)),
  },
];

const handleEdit = (row: ElementValueCode) => {
  router.push({
    name: 'element-value-code-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: ElementValueCode) => {
  const isConfirmed = await confirm({
    title: 'Delete Element Value Code',
    message: `Are you sure you want to delete Element Value Code "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/element-value-codes/${row.id}`);

    notify({
      type: 'success',
      message: 'Element Value Code deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Element Value Code',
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
    const response = await paginationRequest<ElementValueCode>(
      '/api/hcadmin/element-value-codes',
      tablePropsRequest
    );

    elementValueCodeData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: ElementValueCode) => {
  router.push({
    name: 'element-value-code-detail',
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
