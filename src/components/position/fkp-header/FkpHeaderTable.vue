<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="fkpHeaderData"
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
              permission="position.fkp-header.edit"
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
import type { FkpHeader } from './fkp-header';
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
  positionId?: string;
  requestEmploymentId?: string;
  filters?: ColumnFilterValues;
  selected?: FkpHeader[];
}>();

const emit = defineEmits<{
  'update:selected': [value: FkpHeader[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected ?? [],
  set: (value: FkpHeader[]) => emit('update:selected', value),
});

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const fkpHeaderData = ref<PageDto<FkpHeader>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<FkpHeader>[] = [
  {
    key: 'requestNo',
    label: 'No FKP',
    sortable: true,
    redirect: {
      routeName: 'fkp-header-detail',
      params: (row) => ({ id: row.id }),
    },
  },
  {
    key: 'createdDate',
    label: 'Created Date',
    sortable: true,
    field: (row) => useDateFormat(row.createdDate, 'DD MM YYYY'),
  },
  {
    key: 'status',
    label: 'Fkp Status',
    sortable: true,
  },
  {
    key: 'requestDate',
    label: 'FKP Transaction Date',
    sortable: true,
    field: (row) => useDateFormat(row.requestDate, 'DD MM YYYY'),
  },
  {
    key: 'nbrNeed',
    label: 'Number Of Need Need',
    sortable: true,
  },
  {
    key: 'recruitmentPicEmploymentId',
    label: 'Recruitment Employment',
    sortable: true,
    field: (row) => row.recruitmentPicEmployment?.name,
  },
];

const handleEdit = (row: FkpHeader) => {
  router.push({
    name: 'fkp-header-edit',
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

  if (props.positionId) {
    searchParams.append('positionId', props.positionId);
  }

  if (props.requestEmploymentId) {
    searchParams.append('requestEmploymentId', props.requestEmploymentId);
  }
  Object.entries(props.filters ?? {}).forEach(([field, values]) => {
    if (values.length) searchParams.append(field, values.join(','));
  });

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<FkpHeader>(
      '/api/hcadmin/fkp-headers',
      tablePropsRequest
    );

    fkpHeaderData.value = response.data;
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: FkpHeader) => {
  router.push({
    name: 'fkp-header-detail',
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
