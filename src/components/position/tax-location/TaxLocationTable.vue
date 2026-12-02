<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="taxLocationData"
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
              permission="position.tax-location.edit"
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
import type { TaxLocation } from './tax-location'; // Sesuaikan path dengan lokasi interface TaxLocation Anda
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
  selected?: TaxLocation[];
}>();

const emit = defineEmits<{
  'update:selected': [value: TaxLocation[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected ?? [],
  set: (value: TaxLocation[]) => emit('update:selected', value),
});

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const taxLocationData = ref<PageDto<TaxLocation>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<TaxLocation>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
    redirect: {
      routeName: 'tax-location-detail',
      params: (row: TaxLocation) => ({ id: row.id }),
    },
  },
  { key: 'taxLocation', label: 'Tax Location', sortable: true },
  { key: 'taxLocationTaxNo', label: 'Tax No', sortable: true },
  { key: 'noKpp', label: 'No KPP', sortable: true },
  { key: 'taxAuthorize', label: 'Tax Authorize', sortable: true },
];

const handleEdit = (row: TaxLocation) => {
  router.push({
    name: 'tax-location-edit',
    params: {
      id: row.id,
    },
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

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<TaxLocation>(
      '/api/hcadmin/tax-locations',
      tablePropsRequest
    );

    taxLocationData.value = response.data;
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: TaxLocation) => {
  router.push({
    name: 'tax-location-detail',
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
  () => refreshTable(),
  { deep: true }
);

defineExpose({
  refreshTable,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
