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
        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="secondary"
              size="small"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="position.job-family.edit"
            >
              Edit
            </Button>

            <Button
              color="secondary"
              size="small"
              data-testid="btn-delete"
              @click.stop="handleDelete(row)"
              permission="position.job-family.delete"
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
import { JobFamily } from './job-family';
import type { JobFamilyFilterValues } from './JobFamilyFilter.vue';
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
  filters?: JobFamilyFilterValues;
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

const roleData = ref<PageDto<JobFamily>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<JobFamily>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
    redirect: {
      routeName: 'job-family-detail',
      params: (row: JobFamily) => ({ id: row.id }),
    },
  },
  {
    key: 'description',
    label: 'Description',
    sortable: false,
  },
];

const handleEdit = (row: JobFamily) => {
  router.push({
    name: 'job-family-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: JobFamily) => {
  const isConfirmed = await confirm({
    title: 'Delete Job Family',
    message: 'Are you sure you want to delete this Job Family?',
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/job-families/${row.id}`);

    notify({
      type: 'success',
      message: 'Job Family deleted successfully.',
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

  // Handle Dynamic Filter Props
  Object.entries(props.filters ?? {}).forEach(([field, value]) => {
    if (value === null || value === undefined) return;

    if (Array.isArray(value) && value.length > 0) {
      searchParams.append(field, value.join(','));
    } else if (typeof value === 'string' && value.trim()) {
      searchParams.append(field, value.trim());
    }
  });

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<JobFamily>(
      '/api/hcadmin/job-families',
      tablePropsRequest
    );

    roleData.value = response.data;
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: JobFamily) => {
  router.push({
    name: 'job-family-detail',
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
