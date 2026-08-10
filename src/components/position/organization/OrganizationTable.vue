<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="organizationData"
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
              permission="position.organization.edit"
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
              permission="position.organization.delete"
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
import type { Organization } from './organization'; // Sesuaikan path interface Organization Anda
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
  searchKeyword: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const organizationData = ref<PageDto<Organization>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<Organization>[] = [
  { key: 'name', label: 'Organization Name', sortable: true },
  { key: 'organizationCode', label: 'Organization ID', sortable: false },
  {
    key: 'organizationParentName',
    label: 'Organization Parent Name',
    sortable: false,
    field: (row) => row.organizationParent?.name || '-',
    redirect: {
      routeName: 'organization-detail',
      params: (row) => ({
        id: row.organizationParent?.id,
      }),
    },
  },
  {
    key: 'startDate',
    label: 'Start Date',
    sortable: false,
    field: (row) => useDateFormat(row.startDate, 'DD MMMM YYYY'),
  },
  {
    key: 'endDate',
    label: 'End Date',
    sortable: false,
    field: (row) => useDateFormat(row.endDate, 'DD MMMM YYYY'),
  },
  {
    key: 'organizationGroupName',
    label: 'Organization Group',
    sortable: false,
    field: (row) => row.organizationGroup?.name || '-',
    redirect: {
      routeName: 'organization-group-detail',
      params: (row) => ({
        id: row.organizationGroup?.id,
      }),
    },
  },
  {
    key: 'workUnit',
    label: 'Work Unit',
    sortable: false,
  },
  {
    key: 'costCenterName',
    label: 'Cost Center Name',
    sortable: false,
    field: (row) => row.costCenter?.name || '-',
    redirect: {
      routeName: 'cost-center-detail',
      params: (row) => ({
        id: row.costCenter?.id,
      }),
    },
  },
  { key: 'organizationLevel', label: 'Organization Level', sortable: true },
  {
    key: 'organizationLevelCode',
    label: 'Organization Level Code',
    sortable: true,
  },
  {
    key: 'organizationOrder',
    label: 'Organization Order',
    sortable: true,
  },
  {
    key: 'companyName',
    label: 'Company Name',
    sortable: true,
    field: (row) => row.company?.name || '-',
    redirect: {
      routeName: 'company-detail',
      params: (row) => ({
        id: row.company?.id,
      }),
    },
  },
];

const handleEdit = (row: Organization) => {
  router.push({
    name: 'organization-edit',
    params: {
      id: row.id,
    },
  });
};

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const handleDelete = async (row: Organization) => {
  const isConfirmed = await confirm({
    title: 'Delete Organization',
    message: `Are you sure you want to delete organization "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/organizations/${row.id}`);

    notify({
      type: 'success',
      message: 'Organization deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Organization',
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
    // Sesuaikan endpoint API dengan backend Anda
    const response = await paginationRequest<Organization>(
      '/api/hcadmin/organizations',
      tablePropsRequest
    );

    organizationData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: Organization) => {
  router.push({
    name: 'organization-detail', // Pastikan route name ini ada di router Anda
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
