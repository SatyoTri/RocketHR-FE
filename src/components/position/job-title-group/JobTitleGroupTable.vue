<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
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
              permission="position.job-title-group.edit"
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
import { computed, onMounted, ref, watch } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import type { JobTitleGroup } from './job-title-group';
import type { JobTitleGroupFilterValues } from './JobTitleGroupFilter.vue';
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
  filters?: JobTitleGroupFilterValues;
  selected?: JobTitleGroup[];
}>();

const emit = defineEmits<{
  'update:selected': [value: JobTitleGroup[]];
  refreshed: [timestamp: number];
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

const roleData = ref<PageDto<JobTitleGroup>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<JobTitleGroup>[] = [
  {
    key: 'name',
    label: 'Full Name',
    sortable: true,
    redirect: {
      routeName: 'job-title-group-detail',
      params: (row: JobTitleGroup) => ({ id: row.id }),
    },
  },
];

const handleEdit = (row: JobTitleGroup) => {
  router.push({
    name: 'job-title-group-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: JobTitleGroup) => {
  const isConfirmed = await confirm({
    title: 'Delete Job Title Group',
    message: 'Are you sure you want to delete this Job Title Group?',
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/job-title-groups/${row.id}`);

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

  if (props.searchKeyword?.trim()) {
    searchParams.append('search', props.searchKeyword.trim());
  }

  Object.entries(props.filters ?? {}).forEach(([field, value]) => {
    if (value === null || value === undefined) return;

    if (Array.isArray(value) && value.length > 0) {
      searchParams.append(field, value.join(','));
    } else if (typeof value === 'string' && value.trim()) {
      searchParams.append(field, value.trim());
    } else if (typeof value === 'boolean') {
      searchParams.append(field, String(value));
    }
  });

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<JobTitleGroup>(
      '/api/hcadmin/job-title-groups',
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

const handleDetail = (row: JobTitleGroup) => {
  router.push({
    name: 'job-title-group-detail',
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
