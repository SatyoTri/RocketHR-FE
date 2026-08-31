<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="fkpHeaderData"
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
              permission="position.fkp-header.edit"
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
              permission="position.fkp-header.delete"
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
import type { FkpHeader } from './fkp-header';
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
  positionId?: string;
  requestEmploymentId?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const fkpHeaderData = ref<PageDto<FkpHeader>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<FkpHeader>[] = [
  {
    key: 'requestNo',
    label: 'No FKP',
    sortable: true,
  },
  {
    key: 'createdDate',
    label: 'Created Date',
    sortable: true,
    field: (row) => useDateFormat(row.createdDate, 'DD MM YYYY'),
  },
  {
    key: 'status',
    label: 'Fkp Status',
    sortable: true,
  },
  {
    key: 'requestDate',
    label: 'FKP Transaction Date',
    sortable: true,
    field: (row) => useDateFormat(row.requestDate, 'DD MM YYYY'),
  },
  {
    key: 'nbrNeed',
    label: 'Number Of Need Need',
    sortable: true,
  },
  {
    key: 'recruitmentPicEmploymentId',
    label: 'Recruitment Employment',
    sortable: true,
    field: (row) => row.recruitmentPicEmployment?.name,
  },
];

const handleEdit = (row: FkpHeader) => {
  router.push({
    name: 'fkp-header-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: FkpHeader) => {
  const isConfirmed = await confirm({
    title: 'Delete FKP Header',
    message: `Are you sure you want to delete FKP Header "${row.requestNo}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/fkp-headers/${row.id}`);

    notify({
      type: 'success',
      message: 'FKP Header deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete FKP Header',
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

  if (props.positionId) {
    searchParams.append('positionId', props.positionId);
  }

  if (props.requestEmploymentId) {
    searchParams.append('requestEmploymentId', props.requestEmploymentId);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<FkpHeader>(
      '/api/hcadmin/fkp-headers',
      tablePropsRequest
    );

    fkpHeaderData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: FkpHeader) => {
  router.push({
    name: 'fkp-header-detail',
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
