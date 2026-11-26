<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="assignmentRequestData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
      >
        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="secondary"
              data-testid="btn-edit"
              permission="employment.assignment-request.edit"
              @click.stop="handleEdit(row)"
            >
              Edit
            </Button>
          </div>
        </template>
      </BaseTable>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRoute, useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useDateFormat } from '@/composables/useDateFormat';
import type { AssignmentRequestFilterValues } from './AssignmentRequestFilter.vue';
import type { AssignmentRequest } from './assignmet-request.js';

const router = useRouter();
const route = useRoute();

const isEmploymentDetail = computed(
  () => route.name === 'employment-assignment-request'
);

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
  employmentId?: string;
  filterIds?: string;
  filters?: AssignmentRequestFilterValues;
  selected?: AssignmentRequest[];
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
  'update:selected': [value: AssignmentRequest[]];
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

const assignmentRequestData = ref<PageDto<AssignmentRequest>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns = computed<TableColumn<AssignmentRequest>[]>(() => [
  {
    key: 'requestNo',
    label: 'Request No',
    sortable: true,
    redirect: {
      routeName: isEmploymentDetail.value
        ? 'employment-assignment-request-detail'
        : 'assignment-request-detail',
      params: (row) =>
        isEmploymentDetail.value
          ? {
              id: String(props.employmentId),
              assignmentRequestId: String(row.id),
            }
          : { id: String(row.id) },
    },
  },
  {
    key: 'employmentId',
    label: 'Employee No',
    sortable: true,
    field: (row) => row.employment?.name ?? '-',
    redirect: {
      routeName: 'employment-detail',
      params: (row) => ({ id: String(row.employmentId) }),
    },
  },
  {
    key: 'employee',
    label: 'Employee Name',
    sortable: true,
    field: (row) => row.employment?.employee?.name ?? '-',
    redirect: {
      routeName: 'employment-detail',
      params: (row) => ({ id: String(row.employmentId) }),
    },
  },
  {
    key: 'letterNumber',
    label: 'Letter No',
    sortable: true,
  },
  {
    key: 'actionRequest',
    label: 'Transaction Type',
    sortable: true,
  },
  {
    key: 'requestDate',
    label: 'Request Date',
    sortable: true,
    field: (row) =>
      row.requestDate ? useDateFormat(row.requestDate, 'DD MMM YYYY') : '-',
  },
  {
    key: 'startDate',
    label: 'Start Date',
    sortable: true,
    field: (row) =>
      row.startDate ? useDateFormat(row.startDate, 'DD MMM YYYY') : '-',
  },
]);

const handleEdit = (row: AssignmentRequest) => {
  if (isEmploymentDetail.value) {
    router.push({
      name: 'employment-assignment-request-edit',
      params: {
        id: props.employmentId,
        assignmentRequestId: row.id,
      },
    });
  } else {
    router.push({
      name: 'assignment-request-edit',
      params: {
        id: row.id,
      },
    });
  }
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: AssignmentRequest) => {
  const isConfirmed = await confirm({
    title: 'Delete Assignment Request',
    message: `Are you sure you want to delete Assignment Request "${row.requestNo}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/assignment-requests/${row.id}`);

    notify({
      type: 'success',
      message: 'Assignment Request deleted successfully.',
    });

    refreshTable();
  } catch (error: unknown) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Failed to delete Assignment Request',
    });

    console.error(error);
  }
};

const dateFilterFields = new Set([
  'requestDateFrom',
  'requestDateTo',
  'startDateFrom',
  'startDateTo',
]);

const toIsoDateParam = (timestamp: number): string => {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword && !props.filterIds) {
    searchParams.append('search', props.searchKeyword);
  }

  if (isEmploymentDetail.value && props.employmentId) {
    searchParams.append('employmentIds', props.employmentId);
  }

  if (props.filterIds) {
    searchParams.append('ids', props.filterIds);
  }

  Object.entries(props.filters ?? {}).forEach(([field, value]) => {
    if (value === null || value === undefined) return;
    if (
      isEmploymentDetail.value &&
      (field === 'employeeNo' || field === 'employeeName')
    ) {
      return;
    }

    if (Array.isArray(value) && value.length > 0) {
      searchParams.append(field, value.join(','));
    } else if (typeof value === 'string' && value.trim()) {
      searchParams.append(field, value.trim());
    } else if (typeof value === 'boolean') {
      searchParams.append(field, String(value));
    } else if (typeof value === 'number' && dateFilterFields.has(field)) {
      searchParams.append(field, toIsoDateParam(value));
    }
  });

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<AssignmentRequest>(
      '/api/hcadmin/assignment-requests',
      tablePropsRequest
    );

    assignmentRequestData.value = response.data;
    emit('refreshed', Date.now());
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

watch(
  () => props.filters,
  () => {
    refreshTable();
  },
  { deep: true }
);

watch(
  () => props.filterIds,
  (newValue, oldValue) => {
    if (newValue !== oldValue) {
      refreshTable();
    }
  }
);

defineExpose({
  refreshTable,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
