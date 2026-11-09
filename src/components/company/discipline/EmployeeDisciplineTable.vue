<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="employeeDisciplineData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="info"
              light
              size="small"
              icon-left="fas fa-pen"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="company.employee-discipline.edit"
            >
              Edit
            </Button>

            <Button
              color="danger"
              light
              size="small"
              icon-left="fas fa-trash"
              data-testid="btn-delete"
              @click.stop="handleDelete(row)"
              permission="company.employee-discipline.delete"
            >
              Delete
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
import type { EmployeeDiscipline } from './discipline';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRoute, useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import { useDateFormat } from '@/composables/useDateFormat';

const router = useRouter();
const route = useRoute();
const isEmploymentDetail = computed(
  () => route.name === 'employment-discipline'
);

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
  filterIds?: string;
  employmentId?: string;
  disciplineId?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const employeeDisciplineData = ref<PageDto<EmployeeDiscipline>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns = computed<TableColumn<EmployeeDiscipline>[]>(() => [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
    redirect: {
      routeName: isEmploymentDetail.value
        ? 'employment-employee-discipline-detail'
        : 'employee-discipline-detail',
      params: (row) =>
        isEmploymentDetail.value
          ? {
              id: String(route.params.id),
              employeeDisciplineId: String(row.id),
            }
          : { id: String(row.id) },
    },
  },
  {
    key: 'employmentId',
    label: 'Employee No',
    sortable: true,
    field: (row) => row.employment?.name,
    redirect: {
      routeName: 'employment-detail',
      params: 'employmentId',
    },
  },
  {
    key: 'disciplineId',
    label: 'Warning Level',
    sortable: true,
    field: (row) => row.discipline?.name,
    redirect: {
      routeName: 'set-discipline-detail',
      params: 'disciplineId',
    },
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
    key: 'warningLevelId',
    label: 'Warning Level Sequence',
    sortable: true,
    field: (row) => row.discipline?.sequence,
  },
]);

const handleEdit = (row: EmployeeDiscipline) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-employee-discipline-edit'
      : 'employee-discipline-edit',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, employeeDisciplineId: row.id }
      : { id: row.id },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: EmployeeDiscipline) => {
  const isConfirmed = await confirm({
    title: 'Delete Employee Discipline',
    message: `Are you sure you want to delete discipline record "${row.letterNo}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/employee-disciplines/${row.id}`);

    notify({
      type: 'success',
      message: 'Employee discipline deleted successfully.',
    });

    refreshTable();
  } catch (error: unknown) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Failed to delete Employee Discipline',
    });

    console.error(error);
  }
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword && !props.filterIds) {
    searchParams.append('search', props.searchKeyword);
  }

  if (props.filterIds) {
    searchParams.append('ids', props.filterIds);
  }

  if (props.employmentId) {
    searchParams.append('employmentId', props.employmentId);
  }

  if (props.disciplineId) {
    searchParams.append('disciplineId', props.disciplineId);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<EmployeeDiscipline>(
      '/api/hcadmin/employee-disciplines',
      tablePropsRequest
    );

    employeeDisciplineData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: EmployeeDiscipline) => {
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-employee-discipline-detail'
      : 'employee-discipline-detail',
    params: isEmploymentDetail.value
      ? { id: route.params.id as string, employeeDisciplineId: row.id }
      : { id: row.id },
  });
};

const refreshTable = () => {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
};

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
