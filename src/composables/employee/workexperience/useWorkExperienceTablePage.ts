import { onMounted, ref } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { WorkExperienceDto } from '@/components/employee/workexperience/work-experience';

type BaseTableExpose = { requestServerInteraction(): void };

type WorkExperienceTablePageOptions = {
  listRouteName: string;
  detailRouteName: string;
  editRouteName: string;
  apiPath: string;
  defaultColumns?: TableColumn<WorkExperienceDto>[];
  searchKeyword?: string;
};

export const useWorkExperienceTablePage = (
  options: WorkExperienceTablePageOptions
) => {
  const router = useRouter();
  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const tableRef = ref<BaseTableExpose | null>(null);
  const loading = ref(false);
  const searchKeyword = ref(options.searchKeyword ?? '');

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
    { key: 'workExperienceCode', label: 'Work Experience No', sortable: true },
    { key: 'companyName', label: 'Company Name', sortable: false },
    { key: 'jobTittle', label: 'Job Title', sortable: false },
    { key: 'employeeName', label: 'Employee Name', sortable: false },
    { key: 'startYear', label: 'Start Year', sortable: false },
    { key: 'endYear', label: 'End Year', sortable: false },
  ];

  const handleEdit = (row: WorkExperienceDto) => {
    router.push({ name: options.editRouteName, params: { id: row.id } });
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

    if (searchKeyword.value) {
      searchParams.append('search', searchKeyword.value);
    }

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
    } catch (error) {
      console.error('Failed to fetch work experience data', error);
    } finally {
      loading.value = false;
    }
  };

  const handleDetail = (row: WorkExperienceDto) => {
    router.push({ name: options.detailRouteName, params: { id: row.id } });
  };

  const refreshTable = () => {
    pagination.value.page = 1;
    tableRef.value?.requestServerInteraction();
  };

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
    handleEdit,
    handleDelete,
    onRequest,
    handleDetail,
    refreshTable,
  };
};
