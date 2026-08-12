<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="workLocationData"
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
              permission="position.work-location.edit"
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
              permission="position.work-location.delete"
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
import type { WorkLocation } from './work-location'; // Sesuaikan path interface WorkLocation Anda
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useDateFormat } from '@/composables/useDateFormat';
// import { useDateFormat } from '@/composables/useDateFormat'; // Uncomment jika nanti butuh format tanggal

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

const workLocationData = ref<PageDto<WorkLocation>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<WorkLocation>[] = [
  { key: 'branchId', label: 'Branch ID', sortable: false },
  { key: 'name', label: 'Location Name', sortable: true },
  {
    key: 'modifiedDate',
    label: 'Last Modified Date',
    sortable: false,
    field: (row) => useDateFormat(row.modifiedDate, 'DD MMMM YYYY'),
  },
  {
    key: 'branchClassId',
    label: 'Branch Class',
    sortable: false,
    field: (row) => row.branchClass?.name ?? '',
    redirect: {
      routeName: 'branch-class-detail',
      params: (row) => ({
        id: row.branchClass?.id,
      }),
    },
  },
  {
    key: 'isNotVisible',
    label: 'Is Visible',
    sortable: true,
  },
];

const handleEdit = (row: WorkLocation) => {
  router.push({
    name: 'work-location-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: WorkLocation) => {
  const isConfirmed = await confirm({
    title: 'Delete Work Location',
    message: `Are you sure you want to delete work location "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/work-locations/${row.id}`);

    notify({
      type: 'success',
      message: 'Work Location deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Work Location',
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
    const response = await paginationRequest<WorkLocation>(
      '/api/hcadmin/work-locations',
      tablePropsRequest
    );

    workLocationData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: WorkLocation) => {
  router.push({
    name: 'work-location-detail', // Pastikan route name ini didaftarkan di router/index.ts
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
