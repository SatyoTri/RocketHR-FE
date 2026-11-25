<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="employmentData"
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
              permission="employment.employment.edit"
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
import { ref, onMounted, watch, computed } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import type { Employment } from './employment';
import type { EmploymentFilterValues } from '@/components/employment/EmploymentFilter.vue';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useDateFormat } from '@/composables/useDateFormat';

const router = useRouter();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
  filterIds?: string;
  filters?: EmploymentFilterValues;
  selected?: Employment[];
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
  'update:selected': [value: Employment[]];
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

const employmentData = ref<PageDto<Employment>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<Employment>[] = [
  {
    key: 'name',
    label: 'Employment No',
    sortable: true,
    redirect: {
      routeName: 'employment-detail',
      params: 'id',
    },
  },
  {
    key: 'employeeName',
    label: 'Employee Name',
    sortable: true,
    field: (row) => row.employee?.name,
    redirect: {
      routeName: 'employee-detail',
      params: (row) => ({
        id: row.employee?.id,
      }),
    },
  },
  {
    key: 'effectiveDate',
    label: 'Effective Date',
    sortable: true,
    field: (row) =>
      row.effectiveDate ? useDateFormat(row.effectiveDate, 'DD MMM YYYY') : '-',
  },
  {
    key: 'terminationDate',
    label: 'Termination Date',
    sortable: true,
    field: (row) =>
      row.terminationDate
        ? useDateFormat(row.terminationDate, 'DD MMM YYYY')
        : '-',
  },
  {
    key: 'employeeStatus',
    label: 'Employee Status',
    sortable: true,
  },
  {
    key: 'endDateContract',
    label: 'Contract End Date',
    sortable: true,
    field: (row) =>
      row.endDateContract
        ? useDateFormat(row.endDateContract, 'DD MMM YYYY')
        : '-',
  },
];

const handleEdit = (row: Employment) => {
  router.push({
    name: 'employment-edit',
    params: {
      id: row.id,
    },
  });
};

const dateFilterFields = new Set([
  'effectiveDateFrom',
  'effectiveDateTo',
  'terminationDateFrom',
  'terminationDateTo',
  'contractEndDateFrom',
  'contractEndDateTo',
]);

const toIsoDateParam = (timestamp: number): string => {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }

  if (props.filterIds) {
    searchParams.append('ids', props.filterIds);
  }

  // Handle Dynamic Filter Props
  Object.entries(props.filters ?? {}).forEach(([field, value]) => {
    if (value === null || value === undefined) return;

    if (Array.isArray(value) && value.length > 0) {
      searchParams.append(field, value.join(','));
    } else if (typeof value === 'string' && value.trim()) {
      searchParams.append(field, value.trim());
    } else if (typeof value === 'boolean') {
      searchParams.append(field, String(value));
    } else if (typeof value === 'number' && dateFilterFields.has(field)) {
      searchParams.append(field, toIsoDateParam(value));
    }
  });

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<Employment>(
      '/api/hcadmin/employments',
      tablePropsRequest
    );

    employmentData.value = response.data;
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch employment data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: Employment) => {
  router.push({
    name: 'employment-detail',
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

watch(
  () => props.filterIds,
  (newVal, oldVal) => {
    if (newVal !== oldVal) {
      refreshTable();
    }
  }
);

defineExpose({
  refreshTable,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
