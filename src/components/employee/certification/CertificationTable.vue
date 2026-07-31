<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="certificationData"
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

import type { CertificationDto } from './certification';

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

const certificationData = ref<PageDto<CertificationDto>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<CertificationDto>[] = [
  {
    key: 'name',
    label: 'Certification Name',
    sortable: true,
  },

  {
    key: 'type',
    label: 'Type',
    sortable: false,
  },

  {
    key: 'principle',
    label: 'Principle',
    sortable: false,
  },

  {
    key: 'employeeName',
    label: 'Employee Name',
    sortable: false,
  },

  {
    key: 'date',
    label: 'Certification Date',
    sortable: false,
  },

  {
    key: 'expired',
    label: 'Expired Date',
    sortable: false,
  },
];

const handleEdit = (row: CertificationDto) => {
  router.push({
    name: 'certification-edit',

    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();

const { notify } = useNotify();

const handleDelete = async (row: CertificationDto) => {
  const isConfirmed = await confirm({
    title: 'Delete Certification',

    message: `Are you sure you want to delete certification ${row.name}?`,

    confirmText: 'Yes, Delete',

    cancelText: 'Cancel',

    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/certifications/${row.id}`);

    notify({
      type: 'success',

      message: 'Data sertifikasi berhasil dihapus.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',

      message: error.message || 'Gagal menghapus data sertifikasi.',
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
    const response = await paginationRequest<CertificationDto>(
      '/api/hcadmin/certifications',
      tablePropsRequest
    );

    certificationData.value = response.data;
  } catch (error) {
    console.error('Gagal mengambil data certification', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: CertificationDto) => {
  router.push({
    name: 'certification-detail',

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
