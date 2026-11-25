<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
        :columns="columns"
        :data="assignmentData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
      >
        <template #cell-primaryFlag="{ row }">
          <div>
            <CheckCircle
              v-if="row.primaryFlag"
              :width="20"
              :height="20"
              class="has-text-success"
            />
            <XmarkCircle
              v-else
              :width="20"
              :height="20"
              class="has-text-danger"
            />
          </div>
        </template>
        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="secondary"
              data-testid="btn-edit"
              permission="employment.assignment.edit"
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
import type { Assignment } from './assignment';
import type { AssignmentFilterValues } from '@/components/employment/assignment/AssignmentFilter.vue';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRoute, useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useDateFormat } from '@/composables/useDateFormat';
import { CheckCircle, XmarkCircle } from '@iconoir/vue';

const router = useRouter();
const route = useRoute();

const isEmploymentDetail = computed(
  () => route.name === 'employment-assignment'
);

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
  employmentId?: string;
  filterIds?: string;
  filters?: AssignmentFilterValues;
  selected?: Assignment[];
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
  'update:selected': [value: Assignment[]];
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

const assignmentData = ref<PageDto<Assignment>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns = computed<TableColumn<Assignment>[]>(() => [
  {
    key: 'name',
    label: 'Assignment No',
    sortable: true,
    redirect: {
      routeName: isEmploymentDetail.value
        ? 'employment-assignment-detail'
        : 'assignment-detail',
      params: (row) =>
        isEmploymentDetail.value
          ? {
              id: String(props.employmentId),
              assignmentId: String(row.id),
            }
          : { id: String(row.id) },
    },
  },
  {
    key: 'employmentId',
    label: 'Employment No',
    sortable: true,
    field: (row) => row.employment?.name,
    redirect: {
      routeName: 'employment-detail',
      params: (row) => ({ id: String(row.employmentId) }),
    },
  },
  {
    key: 'actionType',
    label: 'Action Type',
    sortable: false,
  },
  {
    key: 'startDate',
    label: 'Start Date',
    sortable: true,
    field: (row) => useDateFormat(row.startDate, 'DD MMM YYYY'),
  },
  {
    key: 'endDate',
    label: 'End Date',
    sortable: true,
    field: (row) => useDateFormat(row.endDate, 'DD MMM YYYY'),
  },
  {
    key: 'primaryFlag',
    label: 'Is Primary',
    sortable: false,
  },
]);

const handleEdit = (row: Assignment) => {
  if (isEmploymentDetail.value) {
    router.push({
      name: 'employment-assignment-edit',
      params: {
        id: props.employmentId,
        assignmentId: row.id,
      },
    });
  } else {
    router.push({
      name: 'assignment-edit',
      params: {
        id: row.id,
      },
    });
  }
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: Assignment) => {
  const isConfirmed = await confirm({
    title: 'Delete Assignment',
    message: `Are you sure you want to delete Assignment "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/assignments/${row.id}`);

    notify({
      type: 'success',
      message: 'Assignment deleted successfully.',
    });

    refreshTable();
  } catch (error: unknown) {
    notify({
      type: 'error',
      message:
        error instanceof Error ? error.message : 'Failed to delete Assignment',
    });

    console.error(error);
  }
};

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

  if (props.searchKeyword && !props.filterIds) {
    searchParams.append('search', props.searchKeyword);
  }

  if (isEmploymentDetail.value && props.employmentId) {
    searchParams.append('employmentId', props.employmentId);
  }

  if (props.filterIds) {
    searchParams.append('ids', props.filterIds);
  }

  // Parameter Filter Dinamis
  if (props.filters) {
    if (props.filters.assignmentNo?.length) {
      props.filters.assignmentNo.forEach((no) =>
        searchParams.append('assignmentNo', no)
      );
    }
    if (props.filters.actionType?.trim()) {
      searchParams.append('actionType', props.filters.actionType.trim());
    }
    if (props.filters.employmentNo?.length) {
      props.filters.employmentNo.forEach((empNo) =>
        searchParams.append('employmentNo', empNo)
      );
    }
    if (props.filters.letterNumber?.trim()) {
      searchParams.append('letterNumber', props.filters.letterNumber.trim());
    }
    if (props.filters.startDateFrom) {
      searchParams.append(
        'startDateFrom',
        toIsoDateParam(props.filters.startDateFrom)
      );
    }
    if (props.filters.startDateTo) {
      searchParams.append(
        'startDateTo',
        toIsoDateParam(props.filters.startDateTo)
      );
    }
    if (props.filters.endDateFrom) {
      searchParams.append(
        'endDateFrom',
        toIsoDateParam(props.filters.endDateFrom)
      );
    }
    if (props.filters.endDateTo) {
      searchParams.append('endDateTo', toIsoDateParam(props.filters.endDateTo));
    }
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<Assignment>(
      '/api/hcadmin/assignments',
      tablePropsRequest
    );

    assignmentData.value = response.data;
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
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
  (newValue, oldValue) => {
    if (newValue !== oldValue) {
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
