<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="userRoleData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #cell-roles="{ row }">
          <div class="tags" v-if="row.roles && row.roles.length > 0">
            <span
              v-for="role in row.roles"
              :key="role.id"
              class="tag is-info is-light font-weight-bold"
            >
              {{ role.name }}
            </span>
          </div>
          <span v-else class="has-text-grey-light">-</span>
        </template>

        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="info"
              light
              size="small"
              icon-left="fas fa-pen"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="settings.user-role-list.edit"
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
              permission="settings.user-role-list.delete"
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
import { ref, onMounted } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';
import BaseTable from '../~global/BaseTable.vue';
import { useRouter } from 'vue-router';
import Button from '../~global/Button.vue';
import { UserRole } from './user-role';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';

const router = useRouter();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: '',
  descending: false,
  page: 1,
  rowsPerPage: 10,
});

const userRoleData = ref<PageDto<UserRole>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<UserRole>[] = [
  {
    key: 'user',
    label: 'User',
    sortable: true,
    field: (row) => row.user?.employee?.name,
  },
  {
    key: 'nip',
    label: 'NIP',
    sortable: true,
    field: (row) => row.user?.username,
  },
  {
    key: 'roles',
    label: 'Role Name',
    sortable: true,
    // field: (row) => row.role?.name,
  },
];

const handleEdit = (row: UserRole) => {
  router.push({
    name: 'user-role-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: UserRole) => {
  const isConfirmed = await confirm({
    title: 'Delete User Role',
    message: 'Are you sure you want to delete this user role?',
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/userroles/${row.id}`);

    notify({
      type: 'success',
      message: 'Role deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'role.',
    });

    console.error(error);
  }
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<UserRole>(
      '/api/hcadmin/userroles',
      tablePropsRequest
    );

    userRoleData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: UserRole) => {
  router.push({
    name: 'user-role-detail',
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
