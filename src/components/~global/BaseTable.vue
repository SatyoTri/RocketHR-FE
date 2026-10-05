<template>
  <div class="box p-0 custom-table-wrapper">
    <div class="table-container mb-0">
      <table class="table is-fullwidth is-hoverable is-size-7 mb-0">
        <thead>
          <tr>
            <!-- Checkbox Header -->
            <th v-if="selectable" class="checkbox-cell">
              <label class="checkbox custom-checkbox">
                <input
                  type="checkbox"
                  @change="toggleAll"
                  :checked="isAllSelected"
                />
                <span class="checkmark"></span>
              </label>
            </th>

            <th
              v-for="(col, index) in columns"
              :key="index"
              :style="{
                width: col.width,
                cursor: col.sortable ? 'pointer' : 'default',
              }"
              @click="handleSort(col.key, col.sortable)"
            >
              <div class="is-flex is-align-items-center">
                {{ col.label }}
                <span v-if="col.sortable" class="icon is-small ml-1 sort-icon">
                  <i
                    class="fas fa-arrows-up-down"
                    :class="{
                      'is-active': pagination.sortBy === col.key,
                      'fa-arrow-down':
                        pagination.sortBy === col.key && pagination.descending,
                      'fa-arrow-up':
                        pagination.sortBy === col.key && !pagination.descending,
                      'fa-arrows-up-down': pagination.sortBy !== col.key,
                    }"
                  ></i>
                </span>
              </div>
            </th>
            <th v-if="hasActions" class="has-text-centered">Action</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="loading">
            <td
              :colspan="totalColumns"
              class="has-text-centered py-6 has-text-grey"
            >
              Loading data...
            </td>
          </tr>

          <tr v-else-if="data.content.length === 0">
            <td
              :colspan="totalColumns"
              class="has-text-centered py-6 has-text-grey"
            >
              No data found.
            </td>
          </tr>

          <tr
            v-else
            v-for="(row, rowIndex) in data.content"
            :key="rowIndex"
            @click="emit('row-click', row)"
          >
            <!-- Checkbox Cell -->
            <td v-if="selectable" class="checkbox-cell" @click.stop>
              <label class="checkbox custom-checkbox">
                <input
                  type="checkbox"
                  :value="row"
                  v-model="selectedRows"
                  @change="emitSelection"
                />
                <span class="checkmark"></span>
              </label>
            </td>

            <td
              v-for="(col, colIndex) in columns"
              :key="colIndex"
              class="has-text-black"
            >
              <!-- Using slots allows the parent to pass the 2-line "Name / Role" format -->
              <slot
                :name="`cell-${String(col.key)}`"
                :row="row"
                :value="getCellValue(row, col)"
              >
                <a
                  v-if="col.redirect"
                  class="has-text-black has-text-weight-medium is-underlined"
                  @click.stop="handleRedirect(col, row)"
                >
                  {{ getCellValue(row, col) ?? '-' }}
                </a>
                <a
                  v-else-if="col.onClick"
                  class="has-text-link has-text-weight-medium"
                  @click.stop="col.onClick(row)"
                >
                  {{ getCellValue(row, col) ?? '-' }}
                </a>
                <span v-else>
                  {{ getCellValue(row, col) ?? '-' }}
                </span>
              </slot>
            </td>

            <td v-if="hasActions" class="has-text-centered" @click.stop>
              <div class="buttons is-centered mb-0">
                <slot name="actions" :row="row">
                  <!-- Default Action button matching the design -->
                  <button
                    class="button is-small is-outlined default-action-btn"
                  >
                    Edit
                  </button>
                </slot>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Custom Footer -->
    <div
      class="table-footer is-flex is-justify-content-space-between is-align-items-center p-3"
    >
      <div class="is-flex is-align-items-center is-size-7 has-text-grey">
        <span class="mr-4">Page {{ pagination.page }} of {{ totalPages }}</span>

        <div class="select is-small custom-dark-select mr-4">
          <select
            :value="pagination.rowsPerPage"
            @change="handleRowsPerPageChange"
          >
            <option
              v-for="size in [5, 10, 25, 50, 100]"
              :key="size"
              :value="size"
            >
              {{ size }} per Page
            </option>
          </select>
        </div>

        <span
          >Showing {{ startItem }} - {{ endItem }} of
          {{ data.totalElements }}</span
        >
      </div>

      <div class="buttons has-addons mb-0 custom-pagination">
        <button
          class="button is-small"
          :disabled="pagination.page === 1 || loading"
          @click="handlePageChange(pagination.page - 1)"
        >
          <i class="fas fa-arrow-left"></i>
        </button>

        <!-- Loop untuk halaman dinamis -->
        <button
          v-for="page in visiblePages"
          :key="page"
          class="button is-small"
          :class="{ 'is-active': pagination.page === page }"
          @click="handlePageChange(page)"
        >
          {{ page }}
        </button>

        <button
          class="button is-small"
          :disabled="data.last || loading || pagination.page === totalPages"
          @click="handlePageChange(pagination.page + 1)"
        >
          <i class="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T">
import { computed, ref, PropType } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { useRouter } from 'vue-router';

const props = defineProps({
  columns: { type: Array as PropType<TableColumn<T>[]>, required: true },
  data: { type: Object as PropType<PageDto<T>>, required: true },
  loading: Boolean,
  pagination: { type: Object as PropType<PaginationDto>, required: true },
  hasActions: { type: Boolean, default: false },
  selectable: { type: Boolean, default: true },
});

const emit = defineEmits<{
  (e: 'update:pagination', val: PaginationDto): void;
  (e: 'request', requestProps: TableRequestDto): void;
  (e: 'row-click', row: T): void;
  (e: 'selection-change', selected: T[]): void;
}>();

const selectedRows = ref<T[]>([]);

const totalColumns = computed(
  () =>
    props.columns.length +
    (props.hasActions ? 1 : 0) +
    (props.selectable ? 1 : 0)
);
const totalPages = computed(
  () =>
    Math.ceil((props.data.totalElements || 0) / props.pagination.rowsPerPage) ||
    1
);

// Tambahkan fungsi computed untuk menghitung halaman yang ditampilkan (maksimal 5 tombol pagination berjejer)
const visiblePages = computed(() => {
  const current = props.pagination.page;
  const total = totalPages.value;
  const delta = 2; // Menampilkan 2 halaman sebelum dan sesudah halaman aktif
  let start = Math.max(1, current - delta);
  let end = Math.min(total, current + delta);

  // Sesuaikan jika berada di awal halaman
  if (current - start < delta) {
    end = Math.min(total, end + (delta - (current - start)));
  }
  // Sesuaikan jika berada di akhir halaman
  if (end - current < delta) {
    start = Math.max(1, start - (delta - (end - current)));
  }

  const pages = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
});

// Perbaiki error type assertion (casting sebagai T[])
const emitSelection = () => {
  emit('selection-change', selectedRows.value as T[]);
};

const toggleAll = (event: Event) => {
  const isChecked = (event.target as HTMLInputElement).checked;
  selectedRows.value = (isChecked ? [...props.data.content] : []) as T[];
  emitSelection();
};

const isAllSelected = computed(() => {
  return (
    props.data.content.length > 0 &&
    selectedRows.value.length === props.data.content.length
  );
});

const triggerRequest = (newPagination: PaginationDto) => {
  emit('update:pagination', newPagination);
  emit('request', { pagination: newPagination });
};

const requestServerInteraction = () => triggerRequest(props.pagination);
defineExpose({ requestServerInteraction });

const handleSort = (key: keyof T | string, sortable?: boolean) => {
  if (!sortable) return;
  triggerRequest({
    ...props.pagination,
    sortBy: String(key),
    descending:
      props.pagination.sortBy === key ? !props.pagination.descending : false,
    page: 1,
  });
};

const handlePageChange = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    triggerRequest({ ...props.pagination, page });
  }
};

const handleRowsPerPageChange = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  triggerRequest({
    ...props.pagination,
    rowsPerPage: Number(target.value),
    page: 1,
  });
};

const startItem = computed(() => {
  if (props.data.totalElements === 0) return 0;
  return (props.pagination.page - 1) * props.pagination.rowsPerPage + 1;
});

const endItem = computed(() =>
  Math.min(
    props.pagination.page * props.pagination.rowsPerPage,
    props.data.totalElements
  )
);

const router = useRouter();

const handleRedirect = (col: TableColumn<T>, row: T) => {
  if (!col.redirect) return;
  const { routeName, params } = col.redirect;
  const routeParams =
    typeof params === 'function'
      ? params(row)
      : { id: String(row[params as keyof T]) };
  router.push({ name: routeName, params: routeParams });
};

const getCellValue = (row: T, col: TableColumn<T>) => {
  return col.field ? col.field(row) : row[col.key as keyof T];
};
</script>

<style scoped>
.custom-table-wrapper {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: none;
}

.table {
  background-color: transparent;
  table-layout: fixed;
}

.table thead th {
  font-weight: 600;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
  padding: 8px 10px;
  background-color: #ffffff;
}

.table tbody td {
  color: #4b5563;
  vertical-align: middle;
  padding: 7px 10px;
  border-bottom: 1px solid #f3f4f6;
}

.table tbody tr:nth-child(even) {
  background-color: #f9fafb;
}

.table tbody tr:nth-child(odd) {
  background-color: #ffffff;
}

.table tbody tr:hover {
  background-color: #f3f4f6;
}

/* Custom Checkbox */
.checkbox-cell {
  width: 32px;
  max-width: 32px;
  padding: 4px !important;
}
.custom-checkbox {
  position: relative;
  display: inline-block;
  width: 20px;
  height: 20px;
}
.custom-checkbox input {
  opacity: 0;
  width: 0;
  height: 0;
}
.checkmark {
  position: absolute;
  top: 0;
  left: 0;
  height: 20px;
  width: 20px;
  background-color: #fff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
}
.custom-checkbox input:checked ~ .checkmark {
  background-color: #f3f4f6;
}
.custom-checkbox input:checked ~ .checkmark:after {
  content: '';
  position: absolute;
  display: block;
  left: 6px;
  top: 2px;
  width: 6px;
  height: 12px;
  border: solid #4b5563;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

/* Sort Icons */
.sort-icon i {
  color: #d1d5db;
  font-size: 0.8rem;
}
.sort-icon i.is-active {
  color: #374151;
}

/* Default Action Button */
.default-action-btn {
  border-radius: 6px;
  border-color: #d1d5db;
  color: #374151;
  font-weight: 500;
}

/* Footer & Pagination */
.table-footer {
  background-color: #f9fafb;
  border-top: 1px solid #e5e7eb;
}

.custom-dark-select select {
  background-color: #4b5563;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 4px 30px 4px 12px;
}
.custom-dark-select::after {
  border-color: white !important;
}

.custom-pagination .button {
  border-color: #d1d5db;
  color: #374151;
  background-color: #ffffff;
}
.custom-pagination .button:first-child {
  border-top-left-radius: 6px;
  border-bottom-left-radius: 6px;
}
.custom-pagination .button:last-child {
  border-top-right-radius: 6px;
  border-bottom-right-radius: 6px;
}
.custom-pagination .button.is-active {
  background-color: #e5e7eb;
  font-weight: 600;
}
.custom-pagination .button:hover {
  background-color: #f3f4f6;
}
</style>
