<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="regionalData"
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
              permission="position.regional.edit"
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
import type { Regional } from './regional'; // Sesuaikan path interface Regional Anda
import type { ColumnFilterValues } from '@/components/position/ColumnFilter.vue';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';

const router = useRouter();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
  filters?: ColumnFilterValues;
  selected?: Regional[];
}>();

const emit = defineEmits<{
  'update:selected': [value: Regional[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected ?? [],
  set: (value: Regional[]) => emit('update:selected', value),
});

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const regionalData = ref<PageDto<Regional>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<Regional>[] = [
  {
    key: 'name',
    label: 'Regional Name',
    sortable: true,
    redirect: {
      routeName: 'regional-detail',
      params: (row: Regional) => ({ id: row.id }),
    },
  },
  {
    key: 'picHcEmploymentName',
    label: 'PIC HC Employment',
    sortable: false,
    field: (row) => row.picHcEmployment?.name || '-',
    redirect: {
      routeName: 'employment-detail',
      params: (row: Regional) => ({
        id: row.picHcEmployment?.id,
      }),
    },
  },
  {
    key: 'picKawilEmploymentName',
    label: 'PIC Kawil Employment',
    sortable: false,
    field: (row) => row.picKawilEmployment?.name || '-',
    redirect: {
      routeName: 'employment-detail',
      params: (row: Regional) => ({
        id: row.picKawilEmployment?.id,
      }),
    },
  },
];

const handleEdit = (row: Regional) => {
  router.push({
    name: 'regional-edit',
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
    const response = await paginationRequest<Regional>(
      '/api/hcadmin/regionals',
      tablePropsRequest
    );

    regionalData.value = response.data;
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

const handleDetail = (row: Regional) => {
  router.push({
    name: 'regional-detail',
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
