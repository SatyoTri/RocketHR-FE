<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="mppDetailData"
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
              permission="position.mpp-detail.edit"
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
import type { MppDetail } from './mpp-detail';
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
  searchKeyword?: string;
  mppId?: string;
  filters?: ColumnFilterValues;
  selected?: MppDetail[];
}>();

const emit = defineEmits<{
  'update:selected': [value: MppDetail[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected ?? [],
  set: (value: MppDetail[]) => emit('update:selected', value),
});

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const mppDetailData = ref<PageDto<MppDetail>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<MppDetail>[] = [
  {
    key: 'name',
    label: 'Detail Name',
    sortable: true,
    redirect: {
      routeName: 'mpp-details-view',
      params: (row) => ({ id: row.id }),
    },
  },
  {
    key: 'mppName',
    label: 'MPP Name',
    sortable: false,
    field: (row) => row.mppName,
    redirect: {
      routeName: 'mpp-detail',
      params: 'mppId',
    },
  },
  {
    key: 'companyOfficeName',
    label: 'Company Office',
    sortable: false,
    field: (row) => row.companyOfficeName || '-',
  },
  { key: 'mppAwal', label: 'MPP Awal', sortable: true },
  { key: 'mppFinal', label: 'MPP Final', sortable: true },
  { key: 'mpeFinal', label: 'MPE Final', sortable: true },
  { key: 'mppAvailable', label: 'Available', sortable: true },
  {
    key: 'startDate',
    label: 'Start Date',
    sortable: true,
    field: (row) =>
      row.startDate ? useDateFormat(row.startDate, 'DD MMMM YYYY') : '-',
  },
  {
    key: 'endDate',
    label: 'End Date',
    sortable: true,
    field: (row) =>
      row.endDate ? useDateFormat(row.endDate, 'DD MMMM YYYY') : '-',
  },
];

const handleEdit = (row: MppDetail) => {
  router.push({
    name: 'mpp-details-edit',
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

  if (props.mppId) {
    searchParams.append('mppId', props.mppId);
  }
  Object.entries(props.filters ?? {}).forEach(([field, values]) => {
    if (!values.length) return;
    if (field === 'mppId' && props.mppId) {
      searchParams.set(field, [...new Set([props.mppId, ...values])].join(','));
    } else {
      searchParams.append(field, values.join(','));
    }
  });

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<MppDetail>(
      '/api/hcadmin/mpp-details',
      tablePropsRequest
    );

    mppDetailData.value = response.data;
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: MppDetail) => {
  router.push({
    name: 'mpp-details-view',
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

watch(
  () => props.filters,
  () => refreshTable(),
  { deep: true }
);

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
