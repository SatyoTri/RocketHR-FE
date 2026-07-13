<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="employeeData"
        :loading="loading"
        @request="onRequest"
      >
        <template #cell-gender="{ value }">
          <span
            class="tag is-light font-weight-bold"
            :class="value === 'Male' ? 'is-info' : 'is-primary'"
          >
            {{ value }}
          </span>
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
import { paginationRequest } from '@/types/pagination/apiHelper'; // Contoh wrapper API Anda
import BaseTable from '../~global/BaseTable.vue';

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);
const filter = ref('');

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
  { key: 'gender', label: 'Gender', sortable: true, width: '120px' },
];

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();
  if (filter.value) {
    searchParams.append('query', filter.value);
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

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
