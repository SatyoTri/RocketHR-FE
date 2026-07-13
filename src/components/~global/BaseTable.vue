<template>
  <div class="box p-0">
    <div class="table-container mb-0">
      <table class="table is-fullwidth is-hoverable is-striped">
        <thead>
          <tr>
            <th
              v-for="(col, index) in columns"
              :key="index"
              :style="{
                width: col.width,
                cursor: col.sortable ? 'pointer' : 'default',
              }"
              @click="handleSort(col.key, col.sortable)"
              class="has-text-grey-dark"
            >
              <div class="is-flex is-align-items-center">
                {{ col.label }}
                <span
                  v-if="col.sortable && pagination.sortBy === col.key"
                  class="ml-2"
                >
                  {{ pagination.descending ? '↓' : '↑' }}
                </span>
              </div>
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="loading">
            <td
              :colspan="columns.length"
              class="has-text-centered py-6 has-text-grey"
            >
              Memuat data...
            </td>
          </tr>
          <tr v-else-if="data.content.length === 0">
            <td
              :colspan="columns.length"
              class="has-text-centered py-6 has-text-grey"
            >
              Tidak ada data ditemukan.
            </td>
          </tr>
          <tr v-else v-for="(row, rowIndex) in data.content" :key="rowIndex">
            <td
              v-for="(col, colIndex) in columns"
              :key="colIndex"
              class="is-vcentered"
            >
              <slot
                :name="`cell-${String(col.key)}`"
                :row="row"
                :value="row[col.key as keyof T]"
              >
                {{ row[col.key as keyof T] || '-' }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination Controls -->
    <div
      class="is-flex is-justify-content-space-between is-align-items-center p-4 has-background-white-ter border-top"
    >
      <!-- ... (Sama seperti sebelumnya) ... -->
      <div class="is-flex is-align-items-center">
        <span class="mr-2 is-size-7">Baris per halaman:</span>
        <div class="select is-small">
          <select
            :value="pagination.rowsPerPage"
            @change="handleRowsPerPageChange"
          >
            <option v-for="size in [5, 10, 25, 50]" :key="size" :value="size">
              {{ size }}
            </option>
          </select>
        </div>
      </div>

      <nav class="pagination is-small is-centered mb-0">
        <button
          class="pagination-previous"
          :disabled="pagination.page === 1 || loading"
          @click="handlePageChange(pagination.page - 1)"
        >
          Prev
        </button>
        <button
          class="pagination-next"
          :disabled="data.last || loading"
          @click="handlePageChange(pagination.page + 1)"
        >
          Next
        </button>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T">
import { PropType } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';

const props = defineProps({
  columns: { type: Array as PropType<TableColumn<T>[]>, required: true },
  data: { type: Object as PropType<PageDto<T>>, required: true },
  loading: { type: Boolean, default: false },
  pagination: { type: Object as PropType<PaginationDto>, required: true },
});

// Definisikan Event seperti Quasar (@request)
const emit = defineEmits<{
  (e: 'update:pagination', val: PaginationDto): void;
  (e: 'request', requestProps: TableRequestDto): void; // <--- Mirip param onRequest di Quasar
}>();

// Fungsi inti untuk memicu HTTP Request ke Parent
const triggerRequest = (newPagination: PaginationDto) => {
  emit('update:pagination', newPagination); // Update v-model
  emit('request', { pagination: newPagination }); // Panggil @request di parent
};

// Expose fungsi agar bisa dipanggil via ref (mirip tableRef.value.requestServerInteraction())
const requestServerInteraction = () => {
  triggerRequest(props.pagination);
};

defineExpose({
  requestServerInteraction,
});

// --- Action Handlers ---
const handleSort = (key: keyof T | string, sortable?: boolean) => {
  if (!sortable) return;
  const nextDescending =
    props.pagination.sortBy === key ? !props.pagination.descending : false;

  triggerRequest({
    ...props.pagination,
    sortBy: String(key),
    descending: nextDescending,
    page: 1, // Reset ke halaman 1
  });
};

const handlePageChange = (newPage: number) => {
  triggerRequest({ ...props.pagination, page: newPage });
};

const handleRowsPerPageChange = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  triggerRequest({
    ...props.pagination,
    rowsPerPage: Number(target.value),
    page: 1,
  });
};
</script>

<style scoped>
.border-top {
  border-top: 1px solid #dbdbdb;
}
</style>
