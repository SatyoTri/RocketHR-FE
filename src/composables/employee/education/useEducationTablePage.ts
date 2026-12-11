import { onMounted, ref, watch } from 'vue';
import axios from 'axios';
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
import type { EducationDto } from '@/components/employee/education/education';
import type { EducationFilterValues } from '@/components/employee/education/EducationFilter.vue';

type BaseTableExpose = {
  requestServerInteraction(): void;
};

type EducationTablePageOptions = {
  listRouteName: string;
  detailRouteName: string;
  employeeDetailRouteName?: string;
  employeeScopedDetailRouteName?: string;
  employeeScopedEditRouteName?: string;
  editRouteName: string;
  apiPath: string;
  defaultColumns?: TableColumn<EducationDto>[];
  onRefreshed?: (timestamp: number) => void;
};

export const useEducationTablePage = (options: EducationTablePageOptions) => {
  const router = useRouter();
  const route = useRoute();
  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const tableRef = ref<BaseTableExpose | null>(null);
  const loading = ref(false);
  const searchKeyword = ref('');
  const filters = ref<EducationFilterValues>({
    educationCode: [],
    fullName: [],
    employmentName: [],
    faculty: [],
    major: [],
  });

  const pagination = ref<PaginationDto>({
    sortBy: 'createdDate',
    descending: true,
    page: 1,
    rowsPerPage: 10,
  });

  const educationData = ref<PageDto<EducationDto>>({
    content: [],
    pageNumber: 1,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    last: false,
  });

  const columns = options.defaultColumns ?? [
    {
      key: 'educationCode',
      label: 'Education No',
      sortable: false,
      redirect: {
        routeName:
          options.employeeScopedDetailRouteName ?? options.detailRouteName,
        params: (row) =>
          options.employeeScopedDetailRouteName && route.params.id
            ? {
                id: String(route.params.id),
                educationId: String(row.id),
              }
            : { id: String(row.id) },
      },
    },
    {
      key: 'fullName',
      label: 'Full Name',
      sortable: false,
      ...(options.employeeDetailRouteName && {
        redirect: {
          routeName: options.employeeDetailRouteName,
          params: 'employeeId',
        },
      }),
    },
    {
      key: 'employmentName',
      label: 'Employee No',
      sortable: false,
      redirect: {
        routeName: 'employment-detail',
        params: 'employmentId',
      },
    },
    { key: 'faculty', label: 'Faculty', sortable: false },
    { key: 'major', label: 'Major', sortable: false },
  ];

  const handleEdit = (row: EducationDto) => {
    router.push({
      name:
        options.employeeScopedEditRouteName && route.params.id
          ? options.employeeScopedEditRouteName
          : options.editRouteName,
      params:
        options.employeeScopedEditRouteName && route.params.id
          ? { id: route.params.id, educationId: row.id }
          : { id: row.id },
    });
  };

  const selectedRows = ref<EducationDto[]>([]);

  const handleBulkDelete = async () => {
    if (selectedRows.value.length === 0) {
      notify({
        type: 'warning',
        message: 'Please select at least one education record to delete.',
      });
      return;
    }

    const isConfirmed = await confirm({
      title: 'Bulk Delete Education Records',
      message: `Are you sure you want to delete ${selectedRows.value.length} selected education records?`,
      confirmText: 'Yes, Delete All',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      loading.value = true;
      const idsToDelete = selectedRows.value.map((row) => row.id);

      await api.delete('/api/hcadmin/educations/bulk-deletes', {
        data: { ids: idsToDelete },
      });

      notify({
        type: 'success',
        message: `${selectedRows.value.length} education records deleted successfully.`,
      });

      selectedRows.value = [];
      refreshTable();
    } catch (error: unknown) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : error instanceof Error
        ? error.message
        : undefined;

      notify({
        type: 'error',
        message:
          message || 'Failed to delete education records.',
      });
      console.error(error);
    } finally {
      loading.value = false;
    }
  };

  const onRequest = async (tableProps: TableRequestDto) => {
    loading.value = true;

    const searchParams = new URLSearchParams();

    if (searchKeyword.value.trim()) {
      searchParams.append('search', searchKeyword.value.trim());
    }

    Object.entries(filters.value).forEach(([field, value]) => {
      if (Array.isArray(value) && value.length > 0) {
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
      const response = await paginationRequest<EducationDto>(
        options.apiPath,
        tablePropsRequest
      );

      educationData.value = response.data;
      options.onRefreshed?.(Date.now());
    } catch (error) {
      console.error('Gagal mengambil data edukasi', error);
    } finally {
      loading.value = false;
    }
  };

  const handleDetail = (row: EducationDto) => {
    router.push({
      name:
        options.employeeScopedDetailRouteName && route.params.id
          ? options.employeeScopedDetailRouteName
          : options.detailRouteName,
      params:
        options.employeeScopedDetailRouteName && route.params.id
          ? { id: route.params.id, educationId: row.id }
          : { id: row.id },
    });
  };

  const refreshTable = () => {
    pagination.value.page = 1;
    tableRef.value?.requestServerInteraction();
  };

  // Otomatis refresh tabel saat filter diubah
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
    educationData,
    columns,
    searchKeyword,
    filters,
    handleEdit,
    handleBulkDelete,
    selectedRows,
    onRequest,
    handleDetail,
    refreshTable,
  };
};
