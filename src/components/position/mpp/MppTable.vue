<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="mppData"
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
              permission="position.mpp.edit"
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
import type { MPP } from './mpp';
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
  positionGroupId?: string;
  filters?: ColumnFilterValues;
  selected?: MPP[];
}>();

const emit = defineEmits<{
  'update:selected': [value: MPP[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected ?? [],
  set: (value: MPP[]) => emit('update:selected', value),
});

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const mppData = ref<PageDto<MPP>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<MPP>[] = [
  {
    key: 'name',
    label: 'MPP Name',
    sortable: true,
    redirect: {
      routeName: 'mpp-detail',
      params: (row) => ({ id: row.id }),
    },
  },
  { key: 'type', label: 'Type', sortable: true },
  {
    key: 'companyOfficeName',
    label: 'Company Office',
    sortable: false,
    field: (row) => row.companyOffice?.name || '-',
    redirect: {
      routeName: 'work-location-detail',
      params: (row) => ({ id: row.companyOffice?.id }),
    },
  },
  {
    key: 'positionGroupName',
    label: 'Position Group',
    sortable: false,
    field: (row) => row.positionGroup?.name || '-',
    redirect: {
      routeName: 'position-group-detail',
      params: (row) => ({ id: row.positionGroup?.id }),
    },
  },
  {
    key: 'createdDate',
    label: 'Created Date',
    sortable: true,
    field: (row) =>
      row.createdDate ? useDateFormat(row.createdDate, 'DD MMMM YYYY') : '-',
  },
];

const handleEdit = (row: MPP) => {
  router.push({
    name: 'mpp-edit',
    params: { id: row.id },
  });
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();
  if (props.searchKeyword?.trim()) {
    searchParams.append('search', props.searchKeyword.trim());
  }
  Object.entries(props.filters ?? {}).forEach(([field, values]) => {
    if (values.length) searchParams.append(field, values.join(','));
  });
  if (props.positionGroupId) {
    searchParams.set('positionGroupId', props.positionGroupId);
  }

  try {
    const response = await paginationRequest<MPP>('/api/hcadmin/mpps', {
      ...tableProps,
      params: searchParams,
    });
    mppData.value = response.data;
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: MPP) => {
  router.push({
    name: 'mpp-detail',
    params: { id: row.id },
  });
};

const refreshTable = () => {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
};

watch(
  () => [props.filters, props.positionGroupId],
  () => refreshTable(),
  { deep: true }
);

defineExpose({ refreshTable });

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
