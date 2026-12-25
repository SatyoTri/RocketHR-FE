<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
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
              color="secondary"
              size="small"
              @click.stop="handleEdit(row)"
              permission="position.work-location.edit"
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
import { computed, ref, onMounted, watch } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import type { WorkLocation } from './work-location';
import type { ColumnFilterValues } from '@/components/position/ColumnFilter.vue';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useDateFormat } from '@/composables/useDateFormat';

const router = useRouter();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
  filters?: ColumnFilterValues;
  selected?: WorkLocation[];
}>();

const emit = defineEmits<{
  'update:selected': [value: WorkLocation[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected ?? [],
  set: (value: WorkLocation[]) => emit('update:selected', value),
});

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
  {
    key: 'name',
    label: 'Location Name',
    sortable: true,
    redirect: {
      routeName: 'work-location-detail',
      params: (row: WorkLocation) => ({ id: row.id }),
    },
  },
  { key: 'branchId', label: 'Branch ID', sortable: false },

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
    field: (row) => row.branchClassEntity?.name ?? row.branchClass?.name ?? '',
    redirect: {
      routeName: 'branch-class-detail',
      params: (row) => ({
        id: row.branchClassEntity?.id ?? row.branchClass?.id ?? row.branchClassId,
      }),
    },
  },
  {
    key: 'isNotVisible',
    label: 'Is Visible',
    sortable: true,
    field: (row) => !row.isNotVisible,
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

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }
  Object.entries(props.filters ?? {}).forEach(([field, values]) => {
    if (values.length) searchParams.append(field, values.join(','));
  });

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
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

watch(
  () => props.filters,
  () => refreshTable(),
  { deep: true }
);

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
