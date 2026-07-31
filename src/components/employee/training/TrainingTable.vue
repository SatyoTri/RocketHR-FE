<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="trainingData"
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
              @click.stop="handleEdit(row)"
            >
              Edit
            </Button>

            <Button
              color="danger"
              light
              size="small"
              icon-left="fas fa-trash"
              @click.stop="handleDelete(row)"
            >
              Hapus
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

import { paginationRequest } from '@/types/pagination/apiHelper';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { api } from '@/boot/axios';

import type { TrainingDto } from './training';

const router = useRouter();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
  employeeId?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);

const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const trainingData = ref<PageDto<TrainingDto>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<TrainingDto>[] = [
  {
    key: 'trainingCode',
    label: 'Training Cde',
    sortable: false,
  },
  {
    key: 'trainingCourse',
    label: 'Training Course',
    sortable: true,
  },
  {
    key: 'trainingInstitution',
    label: 'Institution',
    sortable: true,
  },
  {
    key: 'employeeName',
    label: 'Employee Name',
    sortable: false,
  },
];

const handleEdit = (row: TrainingDto) => {
  router.push({
    name: 'training-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: TrainingDto) => {
  const isConfirmed = await confirm({
    title: 'Delete Training',
    message: `Are you sure you want to delete "${row.trainingCourse}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/trainings/${row.id}`);

    notify({
      type: 'success',
      message: 'Data training berhasil dihapus.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Gagal menghapus data training.',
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

  if (props.employeeId) {
    searchParams.append('employeeId', props.employeeId);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<TrainingDto>(
      '/api/hcadmin/trainings',
      tablePropsRequest
    );

    trainingData.value = response.data;
  } catch (error) {
    console.error('Gagal mengambil data training', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: TrainingDto) => {
  router.push({
    name: 'training-detail',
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
