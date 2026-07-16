<template>
  <section>
    <!-- <div class="level mb-4">
      <div class="level-left">
        <div class="field has-addons">
          <div class="control">
            <input
              class="input is-small"
              type="text"
              placeholder="Cari nama"
              v-model="filter"
              @keyup.enter="handleSearch"
            />
          </div>
          <div class="control">
            <button class="button is-info is-small" @click="handleSearch">
              Search
            </button>
          </div>
        </div>
      </div>
    </div> -->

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
          <button
            class="button is-small is-info is-light"
            @click="handleEdit(row)"
          >
            Edit
          </button>
          <button
            class="button is-small is-danger is-light"
            @click="handleDelete(row)"
          >
            Hapus
          </button>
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
  sortBy: 'fullNameTitle',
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
  { key: 'fullNameTitle', label: 'Nama Lengkap', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'mobilePhone1', label: 'No. Handphone', sortable: false },
  { key: 'gender', label: 'Gender', sortable: true },
  { key: 'employeeId', label: 'Employee ID', sortable: true },
];

const handleEdit = (row: Employee) => {
  router.push(`/employee/${row.employeeId}`);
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
  // if (filter.value) {
  //   searchParams.append('search', filter.value);
  // }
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
