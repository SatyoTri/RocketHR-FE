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
import type { Address } from '@/components/employee/address/address';
import type { AddressFilterValues } from '@/components/employee/address/AddressFilter.vue';

type BaseTableExpose = { requestServerInteraction(): void };

type AddressTablePageOptions = {
  listRouteName: string;
  detailRouteName: string;
  employeeScopedDetailRouteName?: string;
  editRouteName: string;
  employeeScopedEditRouteName?: string;
  apiPath: string;
  defaultColumns?: TableColumn<Address>[];
  searchKeyword?: string;
  onRefreshed?: (timestamp: number) => void;
};

export const useAddressTablePage = (options: AddressTablePageOptions) => {
  const router = useRouter();
  const route = useRoute();
  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const tableRef = ref<BaseTableExpose | null>(null);
  const loading = ref(false);
  const searchKeyword = ref(options.searchKeyword ?? '');

  const filters = ref<AddressFilterValues>({
    addressCode: [],
    employeeName: [],
    employmentName: [],
    address: [],
    type: [],
    phone: [],
    zipCode: [],
  });

  const pagination = ref<PaginationDto>({
    sortBy: 'createdDate',
    descending: true,
    page: 1,
    rowsPerPage: 10,
  });

  const addressData = ref<PageDto<Address>>({
    content: [],
    pageNumber: 1,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    last: false,
  });

  const columns = options.defaultColumns ?? [
    {
      key: 'addressCode',
      label: 'Address No',
      sortable: false,
      redirect: {
        routeName:
          options.employeeScopedDetailRouteName ?? options.detailRouteName,
        params: (row) =>
          options.employeeScopedDetailRouteName && route.params.id
            ? {
                id: String(route.params.id),
                addressId: String(row.id),
              }
            : { id: String(row.id) },
      },
    },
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
      key: 'employmentName',
      label: 'Employee No',
      sortable: false,
      redirect: {
        routeName: 'employment-detail',
        params: 'employmentId',
      },
    },
    { key: 'address', label: 'Address', sortable: false },
    { key: 'rt', label: 'RT', sortable: false },
    { key: 'rw', label: 'RW', sortable: false },
    { key: 'subDistrict', label: 'Sub District', sortable: false },
    { key: 'district', label: 'District', sortable: false },
    { key: 'city', label: 'City', sortable: false },
    { key: 'province', label: 'Province', sortable: false },
    { key: 'primaryFlag', label: 'Address Status', sortable: false },
    { key: 'type', label: 'Address Type', sortable: false },
    { key: 'phone', label: 'Phone', sortable: false },
    { key: 'zipCode', label: 'Postal Code', sortable: false },
  ];

  const handleEdit = (row: Address) => {
    router.push({
      name:
        options.employeeScopedEditRouteName && route.params.id
          ? options.employeeScopedEditRouteName
          : options.editRouteName,
      params:
        options.employeeScopedEditRouteName && route.params.id
          ? { id: String(route.params.id), addressId: String(row.id) }
          : { id: String(row.id) },
    });
  };

  const selectedRows = ref<Address[]>([]);

  const handleBulkDelete = async () => {
    if (selectedRows.value.length === 0) {
      notify({
        type: 'warning',
        message: 'Please select at least one address record to delete.',
      });
      return;
    }

    const isConfirmed = await confirm({
      title: 'Bulk Delete Address Records',
      message: `Are you sure you want to delete ${selectedRows.value.length} selected address records?`,
      confirmText: 'Yes, Delete All',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      loading.value = true;
      const idsToDelete = selectedRows.value.map((row) => row.id);

      await api.delete('/api/hcadmin/addresses/bulk-deletes', {
        data: { ids: idsToDelete },
      });

      notify({
        type: 'success',
        message: `${selectedRows.value.length} address records deleted successfully.`,
      });

      selectedRows.value = [];
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message:
          error.response?.data?.message ||
          error.message ||
          'Failed to delete address records.',
      });
      console.error(error);
    } finally {
      loading.value = false;
    }
  };

  const handleDelete = async (row: Address) => {
    const isConfirmed = await confirm({
      title: 'Delete Address Record',
      message: `Are you sure you want to delete address record for ${row.employeeName}?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/addresses/${row.id}`);
      notify({
        type: 'success',
        message: 'Address data deleted successfully.',
      });
      refreshTable();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Failed to delete address data.',
      });
      console.error(error);
    }
  };

  const onRequest = async (tableProps: TableRequestDto) => {
    loading.value = true;

    const searchParams = new URLSearchParams();

    if (searchKeyword.value.trim()) {
      searchParams.append('search', searchKeyword.value.trim());
    }

    // 1. Search Keyword Parameter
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
      const response = await paginationRequest<Address>(
        options.apiPath,
        tablePropsRequest
      );
      addressData.value = response.data;
      options.onRefreshed?.(Date.now());
    } catch (error) {
      console.error('Failed to fetch address data', error);
    } finally {
      loading.value = false;
    }
  };

  const handleDetail = (row: Address) => {
    router.push({
      name:
        options.employeeScopedDetailRouteName && route.params.id
          ? options.employeeScopedDetailRouteName
          : options.detailRouteName,
      params:
        options.employeeScopedDetailRouteName && route.params.id
          ? { id: String(route.params.id), addressId: String(row.id) }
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
    addressData,
    columns,
    searchKeyword,
    filters,
    handleEdit,
    handleDelete,
    handleBulkDelete,
    selectedRows,
    onRequest,
    handleDetail,
    refreshTable,
  };
};
