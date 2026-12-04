<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="mppTransactionData"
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
              permission="position.mpp-transaction.edit"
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
import type { MppTransaction } from './mpp-transaction';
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
  mppDestinationId?: string;
  mppOriginId?: string;
  filters?: ColumnFilterValues;
  selected?: MppTransaction[];
}>();

const emit = defineEmits<{
  'update:selected': [value: MppTransaction[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected ?? [],
  set: (value: MppTransaction[]) => emit('update:selected', value),
});

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const mppTransactionData = ref<PageDto<MppTransaction>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<MppTransaction>[] = [
  {
    key: 'name',
    label: 'Request No',
    sortable: true,
    redirect: {
      routeName: 'mpp-transaction-detail',
      params: (row) => ({ id: row.id }),
    },
  },
  {
    key: 'requestNo',
    label: 'Reference No',
    sortable: true,
  },
  {
    key: 'mppIdDest',
    label: 'Mpp Group Name Destination',
    sortable: false,
    field: (row) => row.mppDest?.name ?? '',
    redirect: {
      routeName: 'mpp-detail',
      params: (row) => ({ id: row.mppDest?.id }),
    },
  },
  {
    key: 'mppIdSource',
    label: 'Mpp Group Name Origin',
    sortable: false,
    field: (row) => row.mppSource?.name ?? '',
    redirect: {
      routeName: 'mpp-detail',
      params: (row) => ({ id: row.mppSource?.id }),
    },
  },
  {
    key: 'positionGroupCodeDest',
    label: 'Position Group Code Destination',
    sortable: false,
    field: (row) => row.mppDest?.positionGroup?.code ?? '-',
  },
  {
    key: 'positionGroupCodeSource',
    label: 'Position Group Code Origin',
    sortable: false,
    field: (row) => row.mppSource?.positionGroup?.code ?? '-',
  },
  {
    key: 'companyOfficeDestinationId',
    label: 'Company Office Destination',
    sortable: false,
    field: (row) => row.mppDest?.companyOffice?.name ?? '',
  },
  {
    key: 'companyOfficeOriginId',
    label: 'Company Office Origin',
    sortable: false,
    field: (row) => row.mppSource?.companyOffice?.name ?? '',
  },
  {
    key: 'requestDate',
    label: 'Request Date',
    sortable: true,
    field: (row) =>
      row.requestDate ? useDateFormat(row.requestDate, 'DD MMMM YYYY') : '-',
  },
  {
    key: 'mppSwitch',
    label: 'MPP Switching',
    sortable: true,
  },
  {
    key: 'mppFinal',
    label: 'MPP Total',
    sortable: true,
  },
];

const handleEdit = (row: MppTransaction) => {
  router.push({
    name: 'mpp-transaction-edit',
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

  if (props.mppDestinationId) {
    searchParams.append('mppIdDest', props.mppDestinationId);
  }

  if (props.mppOriginId) {
    searchParams.append('mppIdSource', props.mppOriginId);
  }
  Object.entries(props.filters ?? {}).forEach(([field, values]) => {
    if (!values.length) return;
    const parentValue =
      field === 'mppIdDest'
        ? props.mppDestinationId
        : field === 'mppIdSource'
        ? props.mppOriginId
        : undefined;
    if (parentValue) {
      searchParams.set(field, [...new Set([parentValue, ...values])].join(','));
    } else {
      searchParams.append(field, values.join(','));
    }
  });

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<MppTransaction>(
      '/api/hcadmin/mpp-transactions',
      tablePropsRequest
    );

    mppTransactionData.value = response.data;
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: MppTransaction) => {
  router.push({
    name: 'mpp-transaction-detail',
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
  () => [props.filters, props.mppDestinationId, props.mppOriginId],
  () => refreshTable(),
  { deep: true }
);

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
