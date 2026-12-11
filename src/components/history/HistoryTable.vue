<template>
  <div v-if="label" class="mt-2 mb-2">
    <label class="compact-label">{{ label }}</label>
  </div>

  <BaseTable
    ref="tableRef"
    v-model:pagination="pagination"
    :columns="columns"
    :data="historyData"
    :loading="loading"
    :has-actions="false"
    :selectable="false"
    @request="onRequest"
  >
    <template #cell-action="{ row }">
      <span v-if="row.columnName?.toUpperCase() === 'ALL'">
        Created
      </span>

      <span v-else-if="hasValue(row.oldValue) && hasValue(row.newValue)">
        Changed <strong>{{ row.columnName }}</strong> from {{ formatValue(row.oldValue) }} to <strong>{{ formatValue(row.newValue) }}</strong>.
      </span>

      <span v-else-if="!hasValue(row.oldValue) && hasValue(row.newValue)">
        Changed <strong>{{ row.columnName }}</strong> to <strong>{{ formatValue(row.newValue) }}</strong>.
      </span>

      <span v-else-if="hasValue(row.oldValue) && !hasValue(row.newValue)">
        Deleted {{ formatValue(row.oldValue) }} in <strong>{{ row.columnName }}</strong>.
      </span>

      <span v-else>
        {{ row.action || '-' }}
      </span>
    </template>
    
    <template #cell-createdDate="{ value }">
      {{ formatDateTime(value) }}
    </template>
  </BaseTable>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import type { TableColumn, PageDto, PaginationDto, TableRequestDto } from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';
import BaseTable from '../~global/BaseTable.vue';
import type { History } from './History';
import CollabsibleSection from '../employee/employee-detail/CollabsibleSection.vue';

const props = defineProps<{
  label: string;
  type: string;
  entityId?: string | null;
  showDivider?: boolean;
}>();

const tableRef = ref<any>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const historyData = ref<PageDto<History>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const formatDateTime = (value?: string | number | null): string => {
  if (!value) return '-';
  
  const strVal = String(value).trim();
  const parsedValue = typeof value === 'string' ? value.replace(' ', 'T') : value;
  const d = new Date(parsedValue);
  if (isNaN(d.getTime())) return strVal;

  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');

  const isDateOnlyString = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(strVal);
  if (isDateOnlyString) {
    return `${day}/${month}/${year}`;
  }

  return `${day}/${month}/${year} ${hours}:${minutes}`;
};

const formatValue = (val?: string | null): string => {
  if (!hasValue(val)) return '-';
  
  const isISOFormat = /^\d{4}-\d{2}-\d{2}/.test(val!);
  const isJavaDateFormat = /^[A-Z][a-z]{2} [A-Z][a-z]{2}/.test(val!);

  if (isISOFormat || isJavaDateFormat) {
    return formatDateTime(val);
  }
  return val!;
};

const columns: TableColumn<History>[] = [
  { key: 'createdDate', label: 'Date', sortable: true, width: '20%' },
  { key: 'createdBy', label: 'User', sortable: true, redirect: {
    routeName: 'employment-detail',
    params: (row) => ({
      id: row.employment?.id,
    }),}, 
    width: '20%'
  },
  { key: 'action', label: 'Action', sortable: false },
];

const hasValue = (val?: string | null): boolean => {
  return val !== null && val !== undefined && val.trim() !== '';
};

const onRequest = async (tableProps: TableRequestDto) => {
  if (!props.entityId) return;

  loading.value = true;
  try {
    const response = await paginationRequest<History>(
      `/api/hcadmin/history/${props.type}/${props.entityId}`,
      tableProps
    );
    historyData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch history data', error);
  } finally {
    loading.value = false;
  }
};

watch(() => props.entityId, (newId) => {
  if (newId) {
    tableRef.value?.requestServerInteraction();
  }
});

onMounted(() => {
  if (props.entityId) {
    tableRef.value?.requestServerInteraction();
  }
});
</script>

<style scoped>
:deep(.table tbody td.py-6) {
  padding-top: 0.5rem !important;    
  padding-bottom: 0.5rem !important;
}

.compact-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: #000000;
  margin-bottom: 0.25rem;
}

</style>