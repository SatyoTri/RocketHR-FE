<template>
  <section class="section">
    <div class="container is-max-widescreen">
      <div class="box">
        <h1 class="title is-4 mb-5">Daftar Karyawan</h1>

        <div class="field mb-4">
          <div class="control">
            <input
              v-model="filter"
              class="input"
              type="text"
              placeholder="Cari karyawan..."
              @keyup.enter="tableRef?.requestServerInteraction()"
            />
          </div>
        </div>

        <!-- Perhatikan penambahan ref="tableRef" dan @request="onRequest" -->
        <BaseTable
          ref="tableRef"
          v-model:pagination="pagination"
          :columns="columns"
          :data="employeeData"
          :loading="loading"
          @request="onRequest"
        >
          <!-- Slots Tetap Sama -->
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
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import ReusableTable from './ReusableTable.vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { Employee } from './Employee';
import { paginationRequest } from '@/types/pagination/apiHelper'; // Contoh wrapper API Anda
import BaseTable from '../~global/BaseTable.vue';

// 1. Setup Refs
const tableRef = ref<InstanceType<typeof ReusableTable> | null>(null);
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
