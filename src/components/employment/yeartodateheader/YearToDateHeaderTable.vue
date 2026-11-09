<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="yearToDateHeaderData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
        @row-click="handleDetail"
        :is-error="isError"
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
              permission="employment.year-to-date-header.edit"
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
              permission="employment.year-to-date-header.delete"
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
import type { YearToDateHeader } from './year-to-date-header';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRoute, useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';

const isError = ref(false);
const router = useRouter();
const route = useRoute();
const isEmploymentDetail = computed(
  () => route.name === 'employment-year-to-date-header'
);

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
  employmentId?: string;
  currentYear?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const yearToDateHeaderData = ref<PageDto<YearToDateHeader>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns = computed<TableColumn<YearToDateHeader>[]>(() => [
  {
    key: 'name',
    label: 'Result YTD Header ID',
    sortable: true,
    redirect: {
      routeName: isEmploymentDetail.value
        ? 'employment-year-to-date-header-detail'
        : 'year-to-date-header-detail',
      params: (row) =>
        isEmploymentDetail.value
          ? {
              id: String(route.params.id),
              yearToDateHeaderId: String(row.id),
            }
          : { id: String(row.id) },
    },
  },
  {
    key: 'employmentId',
    label: 'Employee No',
    sortable: true,
    field: (row) => row.employment?.name,
    redirect: {
      routeName: 'employment-detail',
      params: 'employmentId',
    },
  },
  {
    key: 'sptNo',
    label: 'SPT No',
    sortable: true,
  },
  {
    key: 'currentYear',
    label: 'Current Year',
    sortable: true,
  },
  {
    key: 'companyName',
    label: 'Company Name',
    sortable: true,
  },
]);

const handleEdit = (row: YearToDateHeader) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-year-to-date-header-edit'
      : 'year-to-date-header-edit',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, yearToDateHeaderId: row.id }
      : { id: row.id },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: YearToDateHeader) => {
  const isConfirmed = await confirm({
    title: 'Delete Year To Date Header',
    message: `Are you sure you want to delete year to date header "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/year-to-date-headers/${row.id}`);

    notify({
      type: 'success',
      message: 'Year to date header deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Year To Date Header',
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

  if (props.currentYear) {
    searchParams.append('currentYear', props.currentYear);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<YearToDateHeader>(
      '/api/hcadmin/year-to-date-headers',
      tablePropsRequest
    );

    yearToDateHeaderData.value = response.data;
  } catch (error) {
    isError.value = true;
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: YearToDateHeader) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-year-to-date-header-detail'
      : 'year-to-date-header-detail',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, yearToDateHeaderId: row.id }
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
