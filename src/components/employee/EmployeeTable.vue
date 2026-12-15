<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRows"
        :columns="columns"
        :data="employeeData"
        :loading="loading"
        :has-actions="true"
        :selectable="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #cell-gender="{ value }">
          <span
            class="tag is-light font-weight-bold"
            :class="value === 'Male' ? 'is-info' : 'is-primary'"
          >
            {{ value }}
          </span>
        </template>

        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              v-if="row.username && row.keycloakSynced === false"
              color="warning"
              data-testid="btn-retry-keycloak"
              icon-left="fas fa-rotate-right"
              :loading="retryingEmployeeId === row.id"
              permission="employee.employee-list.create"
              @click.stop="handleRetryKeycloak(row)"
            >
              Retry Keycloak
            </Button>
            <Button
              color="secondary"
              data-testid="btn-edit"
              permission="employee.employee-list.edit"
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
import { ref, onMounted, watch } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { Employee } from './Employee';
import { paginationRequest } from '@/types/pagination/apiHelper';
import BaseTable from '../~global/BaseTable.vue';
import { useRouter } from 'vue-router';
import Button from '../~global/Button.vue';

import type { EmployeeFilterValues } from './EmployeeFilter.vue';
import { api } from '@/boot/axios';
import type { DefaultResponse } from '@/types/response';
import type { KeycloakSyncResponse } from './generate-employee/applicant-detail/applicant';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

const router = useRouter();
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
  filterIds?: string;
  filters?: EmployeeFilterValues;
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
  'selection-change': [selectedRows: Employee[]];
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);
const retryingEmployeeId = ref<string | null>(null);
const selectedRows = ref<Employee[]>([]);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const employeeData = ref<PageDto<Employee>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<Employee>[] = [
  {
    key: 'name',
    label: 'Full Name',
    sortable: true,
    redirect: {
      routeName: 'employee-detail',
      params: 'id',
    },
  },
  {
    key: 'employmentName',
    label: 'Employee No',
    sortable: true,
    redirect: {
      routeName: 'employment-detail',
      params: 'employmentId',
    },
  },
  { key: 'email', label: 'Email', sortable: true },
  {
    key: 'mobilePhone',
    label: 'No. Handphone',
    sortable: false,
    width: '312px',
  },
  { key: 'gender', label: 'Gender', sortable: true },
];

const handleEdit = (row: Employee) => {
  router.push(`/employee/${row.id}/edit`);
};

const handleRetryKeycloak = async (row: Employee) => {
  if (!row.id) return;

  retryingEmployeeId.value = row.id;
  try {
    const response = await api.post<DefaultResponse<KeycloakSyncResponse>>(
      `/api/hcadmin/employees/${row.id}/retry-keycloak`
    );

    if (response.data.keycloakSynced) {
      notify({
        type: 'success',
        message: `Keycloak user ${
          response.data.username || row.username || ''
        } created successfully.`,
      });
      refreshTable();
    } else {
      notify({
        type: 'error',
        message:
          response.data.message || 'Failed to create user in Keycloak.',
      });
    }
  } catch (error: any) {
    notify({
      type: 'error',
      message:
        error?.message || 'Failed to retry Keycloak user creation.',
    });
  } finally {
    retryingEmployeeId.value = null;
  }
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

  Object.entries(props.filters ?? {}).forEach(([field, value]) => {
    if (Array.isArray(value) && value.length > 0) {
      searchParams.append(field, value.join(','));
    } else if (typeof value === 'string' && value.trim()) {
      searchParams.append(field, value.trim());
    } else if (typeof value === 'boolean' && value === true) {
      searchParams.append(field, 'true');
    }
  });

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<Employee>(
      '/api/hcadmin/employees',
      tablePropsRequest
    );
    employeeData.value = response.data;
    selectedRows.value = []; // Reset pilihan saat fetch data baru
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleBulkDelete = async () => {
  const count = selectedRows.value.length;

  if (!count) {
    notify({
      type: 'warning',
      message: 'Please select at least one employee to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Delete Employees',
    message: `Are you sure you want to delete ${count} selected employee${
      count > 1 ? 's' : ''
    }?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    loading.value = true;

    const ids = selectedRows.value.map((item) => item.id);

    await api.delete('/api/hcadmin/employees/bulk-deletes', {
      data: { ids },
    });

    notify({
      type: 'success',
      message: `${count} employee${count > 1 ? 's' : ''} deleted successfully.`,
    });

    selectedRows.value = [];
    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message:
        error.response?.data?.message ||
        error.message ||
        'Failed to delete employees.',
    });

    console.error(error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: Employee) => {
  router.push({
    name: 'employee-detail',
    params: { id: row.id },
  });
};

const refreshTable = () => {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
};

watch(
  selectedRows,
  (newVal) => {
    emit('selection-change', newVal);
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

watch(
  () => props.filters,
  () => {
    refreshTable();
  },
  { deep: true }
);

defineExpose({
  refreshTable,
  handleBulkDelete,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
