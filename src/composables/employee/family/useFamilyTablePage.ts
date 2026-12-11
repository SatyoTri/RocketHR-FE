import { onMounted, ref, watch } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRoute, useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { FamilyDto } from '@/components/employee/family/family';
import type { FamilyFilterValues } from '@/components/employee/family/FamilyFilter.vue';

type BaseTableExpose = { requestServerInteraction(): void };

type FamilyTablePageOptions = {
  listRouteName: string;
  detailRouteName: string;
  employeeScopedDetailRouteName?: string;
  editRouteName: string;
  employeeScopedEditRouteName?: string;
  apiPath: string;
  defaultColumns?: TableColumn<FamilyDto>[];
  searchKeyword?: string;
  onRefreshed?: (timestamp: number) => void;
};

export const useFamilyTablePage = (options: FamilyTablePageOptions) => {
  const router = useRouter();
  const route = useRoute();
  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const tableRef = ref<BaseTableExpose | null>(null);
  const loading = ref(false);
  const searchKeyword = ref(options.searchKeyword ?? '');

  const filters = ref<FamilyFilterValues>({
    name: [],
    employeeName: [],
    employmentName: [],
    relationship: [],
  });

  const pagination = ref<PaginationDto>({
    sortBy: 'createdDate',
    descending: true,
    page: 1,
    rowsPerPage: 10,
  });

  const familyData = ref<PageDto<FamilyDto>>({
    content: [],
    pageNumber: 1,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    last: false,
  });

  const columns = options.defaultColumns ?? [
    {
      key: 'name',
      label: 'Family Name',
      sortable: false,
      redirect: {
        routeName:
          options.employeeScopedDetailRouteName ?? options.detailRouteName,
        params: (row) =>
          options.employeeScopedDetailRouteName && route.params.id
            ? { id: String(route.params.id), familyId: String(row.id) }
            : { id: String(row.id) },
      },
    },
    { key: 'employeeName', label: 'Employee Name', sortable: false },
    {
      key: 'employmentName',
      label: 'Employee No',
      sortable: false,
      redirect: {
        routeName: 'employment-detail',
        params: 'employmentId',
      },
    },
    { key: 'relationship', label: 'Relationship', sortable: false },
  ];

  const handleEdit = (row: FamilyDto) => {
    router.push({
      name:
        options.employeeScopedEditRouteName && route.params.id
          ? options.employeeScopedEditRouteName
          : options.editRouteName,
      params:
        options.employeeScopedEditRouteName && route.params.id
          ? { id: String(route.params.id), familyId: String(row.id) }
          : { id: String(row.id) },
    });
  };

  const selectedRows = ref<FamilyDto[]>([]);

  const handleBulkDelete = async () => {
    if (selectedRows.value.length === 0) {
      notify({
        type: 'warning',
        message: 'Please select at least one family record to delete.',
      });
      return;
    }

    const isConfirmed = await confirm({
      title: 'Bulk Delete Family Records',
      message: `Are you sure you want to delete ${selectedRows.value.length} selected family records?`,
      confirmText: 'Yes, Delete All',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      loading.value = true;
      const idsToDelete = selectedRows.value.map((row) => row.id);

      await api.delete('/api/hcadmin/families/bulk-deletes', {
        data: { ids: idsToDelete },
      });

      notify({
        type: 'success',
        message: `${selectedRows.value.length} family records deleted successfully.`,
      });

      selectedRows.value = [];
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message:
          error.response?.data?.message ||
          error.message ||
          'Failed to delete family records.',
      });
      console.error(error);
    } finally {
      loading.value = false;
    }
  };

  const handleDelete = async (row: FamilyDto) => {
    const isConfirmed = await confirm({
      title: 'Delete Family Record',
      message: `Are you sure you want to delete family record for ${row.name}?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/families/${row.id}`);
      notify({ type: 'success', message: 'Family data deleted successfully.' });
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Failed to delete family data.',
      });
      console.error(error);
    }
  };

  const onRequest = async (tableProps: TableRequestDto) => {
    loading.value = true;

    const searchParams = new URLSearchParams();

    // 1. Search Keyword
    if (searchKeyword.value) {
      searchParams.append('search', searchKeyword.value);
    }

    Object.entries(filters.value).forEach(([field, value]) => {
      if (Array.isArray(value) && value.length > 0) {
        // Multiple values dikirim sebagai string dipisahkan koma
        const values = value
          .filter((item) => typeof item === 'string' && item.trim())
          .map((item) => item.trim());

        if (values.length > 0) {
          searchParams.append(field, values.join(','));
        }
      }
    });

    const tablePropsRequest: TableRequestDto = {
      ...tableProps,
      params: searchParams,
    };

    try {
      const response = await paginationRequest<FamilyDto>(
        options.apiPath,
        tablePropsRequest
      );
      familyData.value = response.data;
      options.onRefreshed?.(Date.now());
    } catch (error) {
      console.error('Failed to fetch family data', error);
    } finally {
      loading.value = false;
    }
  };

  const handleDetail = (row: FamilyDto) => {
    router.push({
      name:
        options.employeeScopedDetailRouteName && route.params.id
          ? options.employeeScopedDetailRouteName
          : options.detailRouteName,
      params:
        options.employeeScopedDetailRouteName && route.params.id
          ? { id: String(route.params.id), familyId: String(row.id) }
          : { id: String(row.id) },
    });
  };

  const refreshTable = () => {
    pagination.value.page = 1;
    tableRef.value?.requestServerInteraction();
  };

  watch(
    filters,
    () => {
      refreshTable();
    },
    { deep: true }
  );

  onMounted(() => {
    tableRef.value?.requestServerInteraction();
  });

  return {
    tableRef,
    loading,
    pagination,
    familyData,
    columns,
    searchKeyword,
    filters,
    selectedRows,
    handleEdit,
    handleDelete,
    handleBulkDelete,
    onRequest,
    handleDetail,
    refreshTable,
  };
};
