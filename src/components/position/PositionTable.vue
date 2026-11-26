<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="positionData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="secondary"
              size="small"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="position.position.edit"
            >
              Edit
            </Button>

            <Button
              color="secondary"
              size="small"
              data-testid="btn-delete"
              @click.stop="handleDelete(row)"
              permission="position.position.delete"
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
import { ref, onMounted, watch } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';

import type { Position } from './position';
import type { PositionFilterValues } from './PositionFilter.vue';

import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useDateFormat } from '@/composables/useDateFormat';

const router = useRouter();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
  filters?: PositionFilterValues;
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const positionData = ref<PageDto<Position>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

// Menyesuaikan kolom dengan DTO Position
const columns: TableColumn<Position>[] = [
  { key: 'name', label: 'Position Name', sortable: true },
  { key: 'code', label: 'Code', sortable: true },
  {
    key: 'organizationName',
    label: 'Organization',
    sortable: false,
    field: (row) => row.organization?.name || '-',
    redirect: {
      routeName: 'organization-detail',
      params: (row) => ({
        id: row.organization?.id,
      }),
    },
  },
  {
    key: 'parentPositionId',
    label: 'Direct Position Name',
    sortable: true,
    field: (row) => row.parentPosition?.name,
    redirect: {
      routeName: 'position-detail',
      params: (row) => ({
        id: row.parentPosition?.id,
      }),
    },
  },
  {
    key: 'mpp',
    label: 'MPP Group Name',
    sortable: true,
    field: (row) => row.mpp?.name,
    redirect: {
      routeName: 'mpp-detail',
      params: (row) => ({
        id: row.mpp?.id,
      }),
    },
  },
  {
    key: 'jobTitleName',
    label: 'Job Title',
    sortable: false,
    field: (row) => row.jobTitle?.name || '-',
    redirect: {
      routeName: 'job-title-detail',
      params: (row) => ({
        id: row.jobTitle?.id,
      }),
    },
  },
  {
    key: 'positionLevel',
    label: 'Position Level Name',
    sortable: true,
    field: (row) => row.positionLevel?.name,
    redirect: {
      routeName: 'sla-detail',
      params: (row) => ({
        id: row.positionLevel?.id,
      }),
    },
  },
  {
    key: 'startDate',
    label: 'Start Date',
    sortable: true,
    field: (row) =>
      row.startDate ? useDateFormat(row.startDate, 'DD MMMM YYYY') : '-',
  },
  {
    key: 'endDate',
    label: 'End Date',
    sortable: true,
    field: (row) =>
      row.endDate ? useDateFormat(row.endDate, 'DD MMMM YYYY') : '-',
  },
  {
    key: 'createdDate',
    label: 'Created Date',
    sortable: true,
    field: (row) =>
      row.createdDate ? useDateFormat(row.createdDate, 'DD MMMM YYYY') : '-',
  },
];

const handleEdit = (row: Position) => {
  router.push({
    name: 'position-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: Position) => {
  const isConfirmed = await confirm({
    title: 'Delete Position',
    message: `Are you sure you want to delete Position "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    // Memanggil endpoint Position Controller yang sudah kita buat
    await api.delete(`/api/hcadmin/positions/${row.id}`);

    notify({
      type: 'success',
      message: 'Position deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Position',
    });
    console.error(error);
  }
};

const dateFilterFields = new Set([
  'startDateFrom',
  'startDateTo',
  'endDateFrom',
  'endDateTo',
]);

const toIsoDateParam = (timestamp: number): string => {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }

  // Handle Dynamic Filter Props
  Object.entries(props.filters ?? {}).forEach(([field, value]) => {
    if (value === null || value === undefined) return;

    if (Array.isArray(value) && value.length > 0) {
      searchParams.append(field, value.join(','));
    } else if (typeof value === 'string' && value.trim()) {
      searchParams.append(field, value.trim());
    } else if (typeof value === 'boolean') {
      // isActive=false berarti tampilkan semua data
      if (field === 'isActive' && !value) return;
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
    const response = await paginationRequest<Position>(
      '/api/hcadmin/positions',
      tablePropsRequest
    );

    positionData.value = response.data;
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: Position) => {
  router.push({
    name: 'position-detail', // Sesuaikan dengan nama route detail Position Anda
    params: {
      id: row.id,
    },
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

defineExpose({
  refreshTable,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
