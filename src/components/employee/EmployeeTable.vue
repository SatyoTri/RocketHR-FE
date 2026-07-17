<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="employeeData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #cell-gender="{ value }">
          <span
            class="tag is-light font-weight-bold"
            :class="value === 'Male' ? 'is-info' : 'is-primary'"
          >
            {{ value }}
          </span>
        </template>

        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="info"
              light
              size="small"
              icon-left="fas fa-pen"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
            >
              Edit
            </Button>

            <Button
              color="danger"
              light
              size="small"
              icon-left="fas fa-trash"
              data-testid="btn-delete"
              @click.stop="handleDelete(row)"
            >
              Hapus
            </Button>
          </div>
        </template>
      </BaseTable>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { Employee } from './Employee';
import { paginationRequest } from '@/types/pagination/apiHelper';
import BaseTable from '../~global/BaseTable.vue';
import { useRouter } from 'vue-router';
import Button from '../~global/Button.vue';

const router = useRouter();

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'name',
  descending: false,
  page: 1,
  rowsPerPage: 10,
});

const employeeData = ref<PageDto<Employee>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<Employee>[] = [
  { key: 'name', label: 'Nama Lengkap', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'mobilePhone1', label: 'No. Handphone', sortable: false },
  { key: 'gender', label: 'Gender', sortable: true },
  { key: 'employeeId', label: 'Employee ID', sortable: true },
];

const handleEdit = (row: Employee) => {
  router.push(`/employee/${row.employeeId}/edit`);
};

const handleDelete = async (row: Employee) => {
  if (
    confirm(`Apakah Anda yakin ingin menghapus karyawan ${row.fullNameTitle}?`)
  ) {
    //logic here
  }
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<Employee>(
      '/api/hcadmin/employees',
      tablePropsRequest
    );

    employeeData.value = response.data;
  } catch (error) {
    console.error('Gagal mengambil data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: Employee) => {
  router.push(`/employee/${row.employeeId}`);
};

const refreshTable = () => {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
};

defineExpose({
  refreshTable,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
