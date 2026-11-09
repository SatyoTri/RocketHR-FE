<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="roleData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #cell-gender="{ value }">
          <span
            class="tag is-light font-weight-bold"
            :class="value === 'Male' ? 'is-info' : 'is-primary'"
          >
            {{ value }}
          </span>
        </template>

        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="info"
              light
              size="small"
              icon-left="fas fa-pen"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="position.job-title-group.edit"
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
              permission="position.job-title-group.delete"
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
import { JobTitleDto } from './JobTitle';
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
  jobTitleGroupId?: string;
  jobFamilyId?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const roleData = ref<PageDto<JobTitleDto>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<JobTitleDto>[] = [
  {
    key: 'name',
    label: 'Full Name',
    sortable: true,
    redirect: {
      routeName: 'job-title-detail',
      params: (row: JobTitleDto) => ({ id: row.id }),
    },
  },
  {
    key: 'jobFamilyName',
    label: 'Job Family Name',
    sortable: false,
    redirect: {
      routeName: 'job-family-detail',
      params: (row: JobTitleDto) => ({ id: row.jobFamilyId }),
    },
  },
  {
    key: 'startDate',
    label: 'Start Date',
    sortable: true,
    field: (row) => useDateFormat(row.startDate, 'DD/MM/YYYY'),
  },

  {
    key: 'endDate',
    label: 'End Date',
    sortable: true,
    field: (row) => useDateFormat(row.endDate, 'DD/MM/YYYY'),
  },
  {
    key: 'jobFamilyName',
    label: 'Job Family Name',
    sortable: false,
    redirect: {
      routeName: 'job-family-detail',
      params: 'jobFamilyId',
    },
  },
  {
    key: 'startDate',
    label: 'Start Date',
    sortable: true,
    field: (row) => useDateFormat(row.startDate, 'DD/MM/YYYY'),
  },

  {
    key: 'endDate',
    label: 'End Date',
    sortable: true,
    field: (row) => useDateFormat(row.endDate, 'DD/MM/YYYY'),
  },
  { key: 'responsibility', label: 'Responsibility', sortable: true },
  { key: 'mainFunction', label: 'Main Function', sortable: true },
  { key: 'contractMonth', label: 'Contract Month', sortable: true },
];

const getQueryParams = () => {
  const query: Record<string, string> = {};

  if (props.jobTitleGroupId) {
    query.jobTitleGroupId = props.jobTitleGroupId;
  }

  if (props.jobFamilyId) {
    query.jobFamilyId = props.jobFamilyId;
  }

  return Object.keys(query).length > 0 ? query : undefined;
};

const handleEdit = (row: JobTitleDto) => {
  router.push({
    name: 'job-title-edit',
    params: { id: row.id },
    query: getQueryParams(),
  });
};
const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: JobTitleDto) => {
  const isConfirmed = await confirm({
    title: 'Delete Job Title',
    message: 'Are you sure you want to delete this Job Title?',
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/job-titles/${row.id}`);

    notify({
      type: 'success',
      message: 'Job Title Group deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed',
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

  if (props.jobTitleGroupId) {
    searchParams.append('jobTitleGroupId', props.jobTitleGroupId);
  }

  if (props.jobFamilyId) {
    searchParams.append('jobFamilyId', props.jobFamilyId);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<JobTitleDto>(
      '/api/hcadmin/job-titles',
      tablePropsRequest
    );

    roleData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: JobTitleDto) => {
  router.push({
    name: 'job-title-detail',
    params: { id: row.id },
    query: getQueryParams(),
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
