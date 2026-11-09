<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="interfaceData"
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
              permission="employment.interface.edit"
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
              permission="employment.interface.delete"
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
import type { InterfaceDTO } from './interface';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRoute, useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';

const router = useRouter();
const route = useRoute();
const isEmploymentDetail = computed(() => route.name === 'employment-interface');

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

const interfaceData = ref<PageDto<InterfaceDTO>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns = computed<TableColumn<InterfaceDTO>[]>(() => [
  {
    key: 'name',
    label: 'name',
    sortable: true,
    redirect: {
      routeName: isEmploymentDetail.value
        ? 'employment-interface-detail'
        : 'interface-detail',
      params: (row) =>
        isEmploymentDetail.value
          ? {
              id: String(route.params.id),
              interfaceId: String(row.id),
            }
          : { id: String(row.id) },
    },
  },
  {
    key: 'payrollPeriodId',
    label: 'Payroll Name',
    sortable: true,
    field: (row) => row.payrollPeriod?.name,
    redirect: {
      routeName: 'payroll-period-detail',
      params: 'payrollPeriodId',
    },
  },
  {
    key: 'packageHeadeID',
    label: 'Package Header',
    sortable: true,
    field: (row) => row.packageHeader?.name,
    redirect: {
      routeName: 'package-header-detail',
      params: 'packageHeaderId',
    },
  },
]);

const handleEdit = (row: InterfaceDTO) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-interface-edit'
      : 'interface-edit',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, interfaceId: row.id }
      : { id: row.id },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: InterfaceDTO) => {
  const isConfirmed = await confirm({
    title: 'Delete Interface',
    message: `Are you sure you want to delete interface "${
      row.payrollName || row.id
    }"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/interfaces/${row.id}`);

    notify({
      type: 'success',
      message: 'Interface deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Interface',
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
    const response = await paginationRequest<InterfaceDTO>(
      '/api/hcadmin/interfaces',
      tablePropsRequest
    );

    interfaceData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: InterfaceDTO) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-interface-detail'
      : 'interface-detail',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, interfaceId: row.id }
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
