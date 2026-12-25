<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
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
              color="secondary"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="employment.interface.edit"
            >
              Edit
            </Button>

            <!-- <Button
              color="danger"
              size="small"
              icon-left="fas fa-trash"
              data-testid="btn-delete"
              @click.stop="handleDelete(row)"
              permission="employment.interface.delete"
            >
              Delete
            </Button> -->
          </div>
        </template>
      </BaseTable>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import type { InterfaceDTO } from './interface';
import type { InterfaceFilterValues } from './InterfaceFilter.vue';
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
  () => route.name === 'employment-interface'
);

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
  employmentId?: string;
  filters?: InterfaceFilterValues;
  selected?: InterfaceDTO[];
}>();

const emit = defineEmits<{
  'update:selected': [value: InterfaceDTO[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected || [],
  set: (val) => emit('update:selected', val),
});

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
    label: 'Name',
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
    key: 'employeeNo',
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
  {
    key: 'totalWorkMonth',
    label: 'Total Work Month',
    sortable: true,
  },
  {
    key: 'totalNoWorkAttendBefore',
    label: 'Total No Work Attend Before',
    sortable: true,
  },
  {
    key: 'totalOvertimeIndex',
    label: 'Total Overtime Index',
    sortable: true,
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

  if (props.searchKeyword?.trim()) {
    searchParams.append('search', props.searchKeyword.trim());
  }

  if (props.employmentId) {
    searchParams.append('employmentId', props.employmentId);
  }

  Object.entries(props.filters ?? {}).forEach(([field, value]) => {
    if (value === null || value === undefined) return;
    if (field === 'employeeNo' && props.employmentId) return;

    if (Array.isArray(value) && value.length > 0) {
      searchParams.append(field, value.join(','));
    } else if (typeof value === 'string' && value.trim()) {
      searchParams.append(field, value.trim());
    } else if (typeof value === 'boolean') {
      searchParams.append(field, String(value));
    } else if (typeof value === 'number' && !Number.isNaN(value)) {
      searchParams.append(field, String(value));
    }
  });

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
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch interface data', error);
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

watch(
  () => props.filters,
  () => {
    refreshTable();
  },
  { deep: true }
);

watch(
  () => props.employmentId,
  () => {
    refreshTable();
  }
);

defineExpose({
  refreshTable,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
