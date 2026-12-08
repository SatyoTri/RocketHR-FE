<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="groupLocationData"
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
              permission="position.group-location.edit"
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
import { GroupLocation } from './group-location'; // Pastikan path file interface sesuai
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
  selected?: GroupLocation[];
}>();

const emit = defineEmits<{
  'update:selected': [value: GroupLocation[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected ?? [],
  set: (value: GroupLocation[]) => emit('update:selected', value),
});

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const groupLocationData = ref<PageDto<GroupLocation>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

// Menyesuaikan kolom dengan DTO Group Location
const columns: TableColumn<GroupLocation>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
    redirect: {
      routeName: 'group-location-detail',
      params: (row: GroupLocation) => ({ id: row.id }),
    },
  },
  // {
  //   key: 'code',
  //   label: 'Code',
  //   sortable: true,
  // },
  // {
  //   key: 'groupLevel',
  //   label: 'Group Level',
  //   sortable: true,
  // },
  // {
  //   key: 'groupLocationParent',
  //   label: 'Group Location Parent',
  //   sortable: true,
  //   field: (row: GroupLocation) => row.groupLocationParent?.name ?? '',
  //   redirect: {
  //     routeName: 'group-location-detail',
  //     params: (row: GroupLocation) => ({
  //       id: row.groupLocationParent?.id ?? '',
  //     }),
  //   },
  // },
  // {
  //   key: 'description',
  //   label: 'Description',
  //   sortable: true,
  // },
];

const handleEdit = (row: GroupLocation) => {
  router.push({
    name: 'group-location-edit', // Pastikan nama route ini sudah didaftarkan di router/index.ts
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
    const response = await paginationRequest<GroupLocation>(
      '/api/hcadmin/group-locations',
      tablePropsRequest
    );

    groupLocationData.value = response.data;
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

const handleDetail = (row: GroupLocation) => {
  router.push({
    name: 'group-location-detail',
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
