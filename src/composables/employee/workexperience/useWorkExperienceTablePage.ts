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
import type { WorkExperienceDto } from '@/components/employee/workexperience/work-experience';
import type { WorkExperienceFilterValues } from '@/components/employee/workexperience/WorkExperienceFilter.vue';

type BaseTableExpose = { requestServerInteraction(): void };

type WorkExperienceTablePageOptions = {
  listRouteName: string;
  detailRouteName: string;
  employeeScopedDetailRouteName?: string;
  editRouteName: string;
  employeeScopedEditRouteName?: string;
  apiPath: string;
  defaultColumns?: TableColumn<WorkExperienceDto>[];
  searchKeyword?: string;
  onRefreshed?: (timestamp: number) => void;
};

export const useWorkExperienceTablePage = (
  options: WorkExperienceTablePageOptions
) => {
  const router = useRouter();
  const route = useRoute();
  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const tableRef = ref<BaseTableExpose | null>(null);
  const loading = ref(false);
  const searchKeyword = ref(options.searchKeyword ?? '');

  const filters = ref<WorkExperienceFilterValues>({
    workExperienceCode: [],
    companyName: '',
    jobTittle: '',
    employeeName: [],
    startYear: '',
    endYear: '',
  });

  const pagination = ref<PaginationDto>({
    sortBy: 'createdDate',
    descending: true,
    page: 1,
    rowsPerPage: 10,
  });

  const workExperienceData = ref<PageDto<WorkExperienceDto>>({
    content: [],
    pageNumber: 1,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    last: false,
  });

  const columns = options.defaultColumns ?? [
    {
      key: 'workExperienceCode',
      label: 'Work Experience No',
      sortable: true,
      redirect: {
        routeName:
          options.employeeScopedDetailRouteName ?? options.detailRouteName,
        params: (row) =>
          options.employeeScopedDetailRouteName && route.params.id
            ? {
                id: String(route.params.id),
                workExperienceId: String(row.id),
              }
            : { id: String(row.id) },
      },
    },
    { key: 'companyName', label: 'Company Name', sortable: false },
    { key: 'jobTittle', label: 'Job Title', sortable: false },
    { key: 'employeeName', label: 'Employee Name', sortable: false },
    { key: 'startYear', label: 'Start Year', sortable: false },
    { key: 'endYear', label: 'End Year', sortable: false },
  ];

  const handleEdit = (row: WorkExperienceDto) => {
    router.push({
      name:
        options.employeeScopedEditRouteName && route.params.id
          ? options.employeeScopedEditRouteName
          : options.editRouteName,
      params:
        options.employeeScopedEditRouteName && route.params.id
          ? {
              id: String(route.params.id),
              workExperienceId: String(row.id),
            }
          : { id: String(row.id) },
    });
  };

  const selectedRows = ref<WorkExperienceDto[]>([]);

  const handleBulkDelete = async () => {
    if (selectedRows.value.length === 0) {
      notify({
        type: 'warning',
        message: 'Please select at least one work experience record to delete.',
      });
      return;
    }

    const isConfirmed = await confirm({
      title: 'Bulk Delete Work Experience Records',
      message: `Are you sure you want to delete ${selectedRows.value.length} selected work experience records?`,
      confirmText: 'Yes, Delete All',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      loading.value = true;
      const idsToDelete = selectedRows.value.map((row) => row.id);

      await api.delete('/api/hcadmin/workexperiences/bulk-deletes', {
        data: { ids: idsToDelete },
      });

      notify({
        type: 'success',
        message: `${selectedRows.value.length} work experience records deleted successfully.`,
      });

      selectedRows.value = [];
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message:
          error.response?.data?.message ||
          error.message ||
          'Failed to delete work experience records.',
      });
      console.error(error);
    } finally {
      loading.value = false;
    }
  };

  const handleDelete = async (row: WorkExperienceDto) => {
    const isConfirmed = await confirm({
      title: 'Delete Work Experience',
      message: `Are you sure you want to delete work experience at ${row.companyName}?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/workexperiences/${row.id}`);
      notify({
        type: 'success',
        message: 'Work experience data deleted successfully.',
      });
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Failed to delete work experience data.',
      });
      console.error(error);
    }
  };

  const onRequest = async (tableProps: TableRequestDto) => {
    loading.value = true;

    const searchParams = new URLSearchParams();

    // 1. Global Search Keyword
    if (searchKeyword.value) {
      searchParams.append('search', searchKeyword.value);
    }

    // 2. Specific Field Filters
    if (filters.value.workExperienceCode.length) {
      filters.value.workExperienceCode.forEach((code) =>
        searchParams.append('workExperienceCode', code)
      );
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
      } else if (typeof value === 'string' && value.trim()) {
        searchParams.append(field, value.trim());
      }
    });

    const tablePropsRequest: TableRequestDto = {
      ...tableProps,
      params: searchParams,
    };

    try {
      const response = await paginationRequest<WorkExperienceDto>(
        options.apiPath,
        tablePropsRequest
      );
      workExperienceData.value = response.data;
      options.onRefreshed?.(Date.now());
    } catch (error) {
      console.error('Failed to fetch work experience data', error);
    } finally {
      loading.value = false;
    }
  };

  const handleDetail = (row: WorkExperienceDto) => {
    router.push({
      name:
        options.employeeScopedDetailRouteName && route.params.id
          ? options.employeeScopedDetailRouteName
          : options.detailRouteName,
      params:
        options.employeeScopedDetailRouteName && route.params.id
          ? {
              id: String(route.params.id),
              workExperienceId: String(row.id),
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
    workExperienceData,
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
