import { onMounted, ref } from 'vue';
import type {
  TableColumn,
  PageDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { EducationDto } from '@/components/employee/education/education';

type BaseTableExpose = {
  requestServerInteraction(): void;
};

type EducationTablePageOptions = {
  listRouteName: string;
  detailRouteName: string;
  editRouteName: string;
  apiPath: string;
  defaultColumns?: TableColumn[];
};

export const useEducationTablePage = (options: EducationTablePageOptions) => {
  const router = useRouter();
  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const tableRef = ref<BaseTableExpose | null>(null);
  const loading = ref(false);
  const searchKeyword = ref('');

  const pagination = ref({
    sortBy: 'createdDate',
    descending: true,
    page: 1,
    rowsPerPage: 10,
  });

  const educationData = ref<PageDto>({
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
    },
    {
      key: 'fullName',
      label: 'Full Name',
      sortable: false,
    },
    {
      key: 'faculty',
      label: 'Faculty',
      sortable: false,
    },
    {
      key: 'major',
      label: 'Major',
      sortable: false,
    },
  ];

  const handleEdit = (row: EducationDto) => {
    router.push({
      name: options.editRouteName,
      params: {
        id: row.id,
      },
    });
  };

  const handleDelete = async (row: EducationDto) => {
    const isConfirmed = await confirm({
      title: 'Delete Education Record',
      message: `Are you sure you want to delete the education record for ${row.fullName}?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) {
      return;
    }

    try {
      await api.delete(`/api/hcadmin/educations/${row.id}`);

      notify({
        type: 'success',
        message: 'Education record has been successfully deleted.',
      });

      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Failed to delete education record.',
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
      const response = await paginationRequest<EducationDto>(
        options.apiPath,
        tablePropsRequest
      );

      educationData.value = response.data;
    } catch (error) {
      console.error('Failed to fetch education data.', error);
    } finally {
      loading.value = false;
    }
  };

  const handleDetail = (row: EducationDto) => {
    router.push({
      name: options.detailRouteName,
      params: {
        id: row.id,
      },
    });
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
    educationData,
    columns,
    searchKeyword,
    handleEdit,
    handleDelete,
    onRequest,
    handleDetail,
    refreshTable,
  };
};
