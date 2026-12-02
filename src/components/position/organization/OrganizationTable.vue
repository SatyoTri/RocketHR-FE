<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRowsModel"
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
              color="secondary"
              size="small"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="position.organization.edit"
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
import type { Organization } from './organization'; // Sesuaikan path interface Organization Anda
import type { ColumnFilterValues } from '@/components/position/ColumnFilter.vue';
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
  organizationGroupId?: string;
  filters?: ColumnFilterValues;
  selected?: Organization[];
}>();

const emit = defineEmits<{
  'update:selected': [value: Organization[]];
  refreshed: [timestamp: number];
}>();

const selectedRowsModel = computed({
  get: () => props.selected ?? [],
  set: (value: Organization[]) => emit('update:selected', value),
});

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
  {
    key: 'name',
    label: 'Organization Name',
    sortable: true,
    redirect: {
      routeName: 'organization-detail',
      params: (row: Organization) => ({ id: row.id }),
    },
  },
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
    query: props.organizationGroupId
      ? { organizationGroupId: props.organizationGroupId }
      : undefined,
  });
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }

  if (props.organizationGroupId) {
    searchParams.append('organizationGroupId', props.organizationGroupId);
  }

  Object.entries(props.filters ?? {}).forEach(([field, values]) => {
    if (values.length) searchParams.append(field, values.join(','));
  });

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<Organization>(
      '/api/hcadmin/organizations',
      tablePropsRequest
    );

    organizationData.value = response.data;
    emit('refreshed', Date.now());
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: Organization) => {
  router.push({
    name: 'organization-detail',
    params: {
      id: row.id,
    },
    query: props.organizationGroupId
      ? { organizationGroupId: props.organizationGroupId }
      : undefined,
  });
};

const refreshTable = () => {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
};

watch(
  () => [props.filters, props.organizationGroupId],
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
