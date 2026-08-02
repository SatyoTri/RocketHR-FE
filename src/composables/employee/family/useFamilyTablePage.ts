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
import type { FamilyDto } from '@/components/employee/family/family';

type BaseTableExpose = { requestServerInteraction(): void };

type FamilyTablePageOptions = {
  listRouteName: string;
  detailRouteName: string;
  editRouteName: string;
  apiPath: string;
  defaultColumns?: TableColumn<FamilyDto>[];
  searchKeyword?: string;
};

export const useFamilyTablePage = (options: FamilyTablePageOptions) => {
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

  const familyData = ref<PageDto<FamilyDto>>({
    content: [],
    pageNumber: 1,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    last: false,
  });

  const columns = options.defaultColumns ?? [
    { key: 'name', label: 'Family Name', sortable: false },
    { key: 'employeeName', label: 'Employee Name', sortable: false },
    { key: 'relationship', label: 'Relationship', sortable: false },
    { key: 'username', label: 'Employee No', sortable: false },
  ];

  const handleEdit = (row: FamilyDto) => {
    router.push({ name: options.editRouteName, params: { id: row.id } });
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
      notify({ type: 'success', message: 'Data keluarga berhasil dihapus.' });
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Gagal menghapus data keluarga.',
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
      const response = await paginationRequest<FamilyDto>(
        options.apiPath,
        tablePropsRequest
      );
      familyData.value = response.data;
    } catch (error) {
      console.error('Gagal mengambil data keluarga', error);
    } finally {
      loading.value = false;
    }
  };

  const handleDetail = (row: FamilyDto) => {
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
    familyData,
    columns,
    searchKeyword,
    handleEdit,
    handleDelete,
    onRequest,
    handleDetail,
    refreshTable,
  };
};
