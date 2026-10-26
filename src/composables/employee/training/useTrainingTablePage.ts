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
import type { TrainingDto } from '@/components/employee/training/training';
import type { TrainingFilterValues } from '@/components/employee/training/TrainingFilter.vue';

type BaseTableExpose = { requestServerInteraction(): void };

type TrainingTablePageOptions = {
  listRouteName: string;
  detailRouteName: string;
  employeeScopedDetailRouteName?: string;
  editRouteName: string;
  employeeScopedEditRouteName?: string;
  apiPath: string;
  defaultColumns?: TableColumn<TrainingDto>[];
  searchKeyword?: string;
  onRefreshed?: (timestamp: number) => void;
};

export const useTrainingTablePage = (options: TrainingTablePageOptions) => {
  const router = useRouter();
  const route = useRoute();
  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const tableRef = ref<BaseTableExpose | null>(null);
  const loading = ref(false);
  const searchKeyword = ref(options.searchKeyword ?? '');

  const filters = ref<TrainingFilterValues>({
    trainingCode: [],
    trainingCourse: '',
    trainingInstitution: '',
    employeeName: [],
  });

  const pagination = ref<PaginationDto>({
    sortBy: 'createdDate',
    descending: true,
    page: 1,
    rowsPerPage: 10,
  });

  const trainingData = ref<PageDto<TrainingDto>>({
    content: [],
    pageNumber: 1,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    last: false,
  });

  const columns = options.defaultColumns ?? [
    {
      key: 'trainingCode',
      label: 'Training Code',
      sortable: false,
      redirect: {
        routeName:
          options.employeeScopedDetailRouteName ?? options.detailRouteName,
        params: (row) =>
          options.employeeScopedDetailRouteName && route.params.id
            ? { id: String(route.params.id), trainingId: String(row.id) }
            : { id: String(row.id) },
      },
    },
    { key: 'trainingCourse', label: 'Training Course', sortable: true },
    { key: 'trainingInstitution', label: 'Institution', sortable: true },
    {
      key: 'employeeName',
      label: 'Employee Name',
      sortable: false,
      redirect: {
        routeName: 'employee-detail',
        params: 'employeeId',
      },
    },
  ];

  const handleEdit = (row: TrainingDto) => {
    router.push({
      name:
        options.employeeScopedEditRouteName && route.params.id
          ? options.employeeScopedEditRouteName
          : options.editRouteName,
      params:
        options.employeeScopedEditRouteName && route.params.id
          ? { id: String(route.params.id), trainingId: String(row.id) }
          : { id: String(row.id) },
    });
  };

  const selectedRows = ref<TrainingDto[]>([]);

  const handleBulkDelete = async () => {
    if (selectedRows.value.length === 0) {
      notify({
        type: 'warning',
        message: 'Please select at least one training record to delete.',
      });
      return;
    }

    const isConfirmed = await confirm({
      title: 'Bulk Delete Training Records',
      message: `Are you sure you want to delete ${selectedRows.value.length} selected training records?`,
      confirmText: 'Yes, Delete All',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      loading.value = true;
      const idsToDelete = selectedRows.value.map((row) => row.id);

      await api.delete('/api/hcadmin/trainings/bulk-deletes', {
        data: { ids: idsToDelete },
      });

      notify({
        type: 'success',
        message: `${selectedRows.value.length} training records deleted successfully.`,
      });

      selectedRows.value = [];
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message:
          error.response?.data?.message ||
          error.message ||
          'Failed to delete training records.',
      });
      console.error(error);
    } finally {
      loading.value = false;
    }
  };

  const handleDelete = async (row: TrainingDto) => {
    const isConfirmed = await confirm({
      title: 'Delete Training',
      message: `Are you sure you want to delete "${row.trainingCourse}"?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/trainings/${row.id}`);
      notify({
        type: 'success',
        message: 'Training data deleted successfully.',
      });
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Failed to delete training data.',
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
      const response = await paginationRequest<TrainingDto>(
        options.apiPath,
        tablePropsRequest
      );
      trainingData.value = response.data;
      options.onRefreshed?.(Date.now());
    } catch (error) {
      console.error('Failed to fetch training data', error);
    } finally {
      loading.value = false;
    }
  };

  const handleDetail = (row: TrainingDto) => {
    router.push({
      name:
        options.employeeScopedDetailRouteName && route.params.id
          ? options.employeeScopedDetailRouteName
          : options.detailRouteName,
      params:
        options.employeeScopedDetailRouteName && route.params.id
          ? { id: String(route.params.id), trainingId: String(row.id) }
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
    trainingData,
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
