import { onMounted, ref } from 'vue';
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
    { key: 'employeeName', label: 'Employee Name', sortable: false },
    { key: 'date', label: 'Certification Date', sortable: false, 
      field: (row) => useDateFormat(row.date, 'DD MM YYYY')
    },
    { key: 'expired', label: 'Expired Date', sortable: false,
      field: (row) => useDateFormat(row.date, 'DD MM YYYY')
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

    if (searchKeyword.value) {
      searchParams.append('search', searchKeyword.value);
    }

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
    handleEdit,
    handleDelete,
    onRequest,
    handleDetail,
    refreshTable,
  };
};
