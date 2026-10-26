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
import type { CertificationDto } from '@/components/employee/certification/certification';
import type { CertificationFilterValues } from '@/components/employee/certification/CertificationFilter.vue';
import { useDateFormat } from '@/composables/useDateFormat';

type BaseTableExpose = { requestServerInteraction(): void };

type CertificationTablePageOptions = {
  listRouteName: string;
  detailRouteName: string;
  employeeScopedDetailRouteName?: string;
  editRouteName: string;
  employeeScopedEditRouteName?: string;
  apiPath: string;
  defaultColumns?: TableColumn<CertificationDto>[];
  searchKeyword?: string;
  onRefreshed?: (timestamp: number) => void;
};

export const useCertificationTablePage = (
  options: CertificationTablePageOptions
) => {
  const router = useRouter();
  const route = useRoute();
  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const tableRef = ref<BaseTableExpose | null>(null);
  const loading = ref(false);
  const searchKeyword = ref(options.searchKeyword ?? '');

  const filters = ref<CertificationFilterValues>({
    name: '',
    type: '',
    principle: '',
    employeeName: [],
  });

  const pagination = ref<PaginationDto>({
    sortBy: 'createdDate',
    descending: true,
    page: 1,
    rowsPerPage: 10,
  });

  const certificationData = ref<PageDto<CertificationDto>>({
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
      label: 'Certification Name',
      sortable: true,
      redirect: {
        routeName:
          options.employeeScopedDetailRouteName ?? options.detailRouteName,
        params: (row) =>
          options.employeeScopedDetailRouteName && route.params.id
            ? {
                id: String(route.params.id),
                certificationId: String(row.id),
              }
            : { id: String(row.id) },
      },
    },
    { key: 'type', label: 'Type', sortable: false },
    { key: 'principle', label: 'Principle', sortable: false },
    {
      key: 'employeeName',
      label: 'Employee Name',
      sortable: false,
      redirect: {
        routeName: 'employee-detail',
        params: 'employeeId',
      },
    },
    {
      key: 'date',
      label: 'Certification Date',
      sortable: false,
      field: (row) => useDateFormat(row.date, 'DD MM YYYY'),
    },
    {
      key: 'expired',
      label: 'Expired Date',
      sortable: false,
      field: (row) => useDateFormat(row.expired, 'DD MM YYYY'),
    },
  ];

  const handleEdit = (row: CertificationDto) => {
    router.push({
      name:
        options.employeeScopedEditRouteName && route.params.id
          ? options.employeeScopedEditRouteName
          : options.editRouteName,
      params:
        options.employeeScopedEditRouteName && route.params.id
          ? {
              id: String(route.params.id),
              certificationId: String(row.id),
            }
          : { id: String(row.id) },
    });
  };

  const selectedRows = ref<CertificationDto[]>([]);

  const handleBulkDelete = async () => {
    if (selectedRows.value.length === 0) {
      notify({
        type: 'warning',
        message: 'Please select at least one certification record to delete.',
      });
      return;
    }

    const isConfirmed = await confirm({
      title: 'Bulk Delete Certification Records',
      message: `Are you sure you want to delete ${selectedRows.value.length} selected certification records?`,
      confirmText: 'Yes, Delete All',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      loading.value = true;
      const idsToDelete = selectedRows.value.map((row) => row.id);

      await api.delete('/api/hcadmin/certifications/bulk-deletes', {
        data: { ids: idsToDelete },
      });

      notify({
        type: 'success',
        message: `${selectedRows.value.length} certification records deleted successfully.`,
      });

      selectedRows.value = [];
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message:
          error.response?.data?.message ||
          error.message ||
          'Failed to delete certification records.',
      });
      console.error(error);
    } finally {
      loading.value = false;
    }
  };

  const handleDelete = async (row: CertificationDto) => {
    const isConfirmed = await confirm({
      title: 'Delete Certification',
      message: `Are you sure you want to delete certification ${row.name}?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/certifications/${row.id}`);
      notify({
        type: 'success',
        message: 'Certification data deleted successfully.',
      });
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Failed to delete certification data.',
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

    // 2. Query Filters
    Object.entries(filters.value).forEach(([field, value]) => {
      if (Array.isArray(value) && value.length > 0) {
        // Multiple values dikirim sebagai string dipisahkan koma
        const values = value
          .filter((item) => typeof item === 'string' && item.trim())
          .map((item) => item.trim());

        if (values.length > 0) {
          searchParams.append(field, values.join(','));
        }
      } else if (typeof value === 'string' && value.trim()) {
        searchParams.append(field, value.trim());
      }
    });

    const tablePropsRequest: TableRequestDto = {
      ...tableProps,
      params: searchParams,
    };

    try {
      const response = await paginationRequest<CertificationDto>(
        options.apiPath,
        tablePropsRequest
      );
      certificationData.value = response.data;
      options.onRefreshed?.(Date.now());
    } catch (error) {
      console.error('Failed to fetch certification data', error);
    } finally {
      loading.value = false;
    }
  };

  const handleDetail = (row: CertificationDto) => {
    router.push({
      name:
        options.employeeScopedDetailRouteName && route.params.id
          ? options.employeeScopedDetailRouteName
          : options.detailRouteName,
      params:
        options.employeeScopedDetailRouteName && route.params.id
          ? {
              id: String(route.params.id),
              certificationId: String(row.id),
            }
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
    certificationData,
    columns,
    searchKeyword,
    filters,
    selectedRows,
    handleEdit,
    handleBulkDelete,
    handleDelete,
    onRequest,
    handleDetail,
    refreshTable,
  };
};
