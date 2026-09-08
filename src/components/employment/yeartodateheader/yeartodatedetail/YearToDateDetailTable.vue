<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="yearToDateDetailData"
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
              permission="employment.year-to-date-detail.edit"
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
              permission="employment.year-to-date-detail.delete"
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
import type { YearToDateDetail } from './year-to-date-detail';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';

const router = useRouter();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
  ytdHeaderId?: string;
  payrollElementId?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const yearToDateDetailData = ref<PageDto<YearToDateDetail>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<YearToDateDetail>[] = [
  {
    key: 'name',
    label: 'Code / Name',
    sortable: true,
  },
  {
    key: 'elementType',
    label: 'Element Type',
    sortable: true,
  },
  {
    key: 'elementValueResult',
    label: 'Element Value Result',
    sortable: true,
  },
  {
    key: 'tax',
    label: 'Tax',
    sortable: true,
  },
  {
    key: 'ytdHeaderId',
    label: 'YTD Header',
    sortable: true,
    field: (row) => row.ytdHeader?.name,
    redirect: {
      routeName: 'year-to-date-header-detail',
      params: 'ytdHeaderId',
    },
  },
];

const handleEdit = (row: YearToDateDetail) => {
  router.push({
    name: 'year-to-date-detail-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: YearToDateDetail) => {
  const isConfirmed = await confirm({
    title: 'Delete Year To Date Detail',
    message: `Are you sure you want to delete element detail "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/year-to-date-details/${row.id}`);

    notify({
      type: 'success',
      message: 'Year to date detail deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Year To Date Detail',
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

  if (props.ytdHeaderId) {
    searchParams.append('ytdHeaderId', props.ytdHeaderId);
  }

  if (props.payrollElementId) {
    searchParams.append('payrollElementId', props.payrollElementId);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<YearToDateDetail>(
      '/api/hcadmin/year-to-date-details',
      tablePropsRequest
    );

    yearToDateDetailData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: YearToDateDetail) => {
  router.push({
    name: 'year-to-date-detail-detail',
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
