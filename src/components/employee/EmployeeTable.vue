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
        <template #cell-name="{ row, value }">
          <a
            class="group inline-flex cursor-pointer items-center gap-2.5"
            @click.stop="handleDetail(row)"
          >
            <span
              class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold"
              :class="getAvatarTone(String(value ?? ''))"
            >
              {{ getInitials(String(value ?? '')) }}
            </span>
            <span
              class="font-semibold text-ink-primary transition-colors group-hover:text-brand-action"
            >
              {{ value || '-' }}
            </span>
          </a>
        </template>

        <template #cell-gender="{ value }">
          <span
            v-if="value"
            class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
            :class="
              value === 'Male'
                ? 'bg-[#E6F0FF] text-[#0056B3]'
                : 'bg-[#FCE7F3] text-[#BE185D]'
            "
          >
            {{ value }}
          </span>
          <span v-else class="text-ink-subtle">-</span>
        </template>

        <template #actions="{ row }">
          <div class="inline-flex items-center justify-center">
            <Button
              color="primary"
              light
              size="small"
              :icon-left-component="EditPencil"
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
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { EditPencil } from '@iconoir/vue';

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
  'total-change': [total: number];
  'selection-change': [selectedRows: Employee[]];
}>();

const AVATAR_TONES = [
  'bg-[#EBF3FF] text-[#0056B3]',
  'bg-[#FFEDD5] text-[#C2410C]',
  'bg-[#E0F2FE] text-[#0284C7]',
  'bg-[#DCFCE7] text-[#15803D]',
  'bg-[#FEF3C7] text-[#B45309]',
  'bg-[#FCE7F3] text-[#BE185D]',
];

const getInitials = (name: string) => {
  if (!name || name === '-') return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
};

const getAvatarTone = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_TONES[Math.abs(hash) % AVATAR_TONES.length];
};

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);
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
    emit('total-change', response.data.totalElements ?? 0);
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
