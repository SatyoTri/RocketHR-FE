<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="attendanceGroupData"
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
              permission="position.attendance-group.edit"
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
import { AttendanceGroup } from './attendance-group'; // Pastikan path file interface sesuai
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
  selected?: AttendanceGroup[];
}>();

const emit = defineEmits<{
  'update:selected': [value: AttendanceGroup[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected ?? [],
  set: (value: AttendanceGroup[]) => emit('update:selected', value),
});

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const attendanceGroupData = ref<PageDto<AttendanceGroup>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

// Menyesuaikan kolom dengan DTO Attendance Group
const columns: TableColumn<AttendanceGroup>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
    redirect: {
      routeName: 'attendance-group-detail',
      params: (row: AttendanceGroup) => ({ id: row.id }),
    },
  },
  {
    key: 'code',
    label: 'Code',
    sortable: true,
  },
  {
    key: 'description',
    label: 'Description',
    sortable: true,
  },
  {
    key: 'extId',
    label: 'Ext ID',
    sortable: true,
  },
];

const handleEdit = (row: AttendanceGroup) => {
  router.push({
    name: 'attendance-group-edit', // Pastikan nama route ini sudah didaftarkan di router/index.ts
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
    const response = await paginationRequest<AttendanceGroup>(
      '/api/hcadmin/attendance-groups',
      tablePropsRequest
    );

    attendanceGroupData.value = response.data;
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

const handleDetail = (row: AttendanceGroup) => {
  router.push({
    name: 'attendance-group-detail',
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
