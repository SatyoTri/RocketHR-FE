<template>
  <div class="box p-0 custom-table-wrapper">
    <div class="table-container scrollable-table-container mb-0">
      <table class="table is-fullwidth is-hoverable is-size-7 mb-0">
        <thead>
          <tr>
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
              class="text-s1"
              :style="{
                width: col.width,
                cursor: col.sortable ? 'pointer' : 'default',
              }"
              @click="handleSort(col.key, col.sortable)"
            >
              <div class="is-flex is-align-items-center">
                {{ col.label }}

                <span v-if="col.sortable" class="icon is-small ml-1 sort-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="iconoir-data-transfer-both"
                  >
                    <path
                      d="M7 20V4M7 4L4 7M7 4L10 7"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      :class="{
                        'is-active-arrow':
                          pagination.sortBy === col.key &&
                          !pagination.descending,
                      }"
                    />

                    <path
                      d="M17 4V20M17 20L20 17M17 20L14 17"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      :class="{
                        'is-active-arrow':
                          pagination.sortBy === col.key &&
                          pagination.descending,
                      }"
                    />
                  </svg>
                </span>
              </div>
            </th>

            <th
              v-if="hasActions"
              class="has-text-centered min-w-action text-s1"
            >
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="isError">
            <td :colspan="totalColumns" class="p-0">
              <ErrorState @retry="requestServerInteraction" :showRetry="true" />
            </td>
          </tr>

          <tr v-else-if="loading">
            <td
              :colspan="totalColumns"
              class="has-text-centered py-6 has-text-grey text-b1"
            >
              Loading data...
            </td>
          </tr>

          <tr v-else-if="data.content.length === 0">
            <td :colspan="totalColumns" class="p-0">
              <EmptyState
                title="No Data Available"
                description="No data is available to display at the moment."
              />
            </td>
          </tr>

          <tr
            v-else
            v-for="(row, rowIndex) in data.content"
            :key="rowIndex"
            class="custom-table-row"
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

            <!-- Dynamic Columns -->
            <td
              v-for="(col, colIndex) in columns"
              :key="colIndex"
              class="text-b1"
              :style="{ width: col.width || '327px' }"
            >
              <slot
                :name="`cell-${String(col.key)}`"
                :row="row"
                :value="getCellValue(row, col)"
              >
                <!-- Truncated Text -->
                <span
                  v-if="col.truncate"
                  class="table-cell-truncate"
                  :class="{ 'has-tooltip': col.showTooltip }"
                  :style="{
                    '--max-lines': col.maxLines || 2,
                    maxWidth: col.width || '327px',
                  }"
                  :title="
                    col.showTooltip
                      ? String(getCellValue(row, col) ?? '')
                      : undefined
                  "
                >
                  {{ getCellValue(row, col) ?? '-' }}
                </span>

                <!-- Normal Cell -->
                <template v-else>
                  <a
                    v-if="col.redirect"
                    class="is-underlined text-b1 has-text-black"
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
                </template>
              </slot>
            </td>

            <!-- Action Cell -->
            <td v-if="hasActions" class="has-text-centered" @click.stop>
              <div class="buttons is-centered mb-0">
                <slot name="actions" :row="row">
                  <button
                    class="button is-small is-outlined default-action-btn text-b2"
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
      class="table-footer footer-responsive is-flex is-justify-content-space-between is-align-items-center px-4 py-3"
    >
      <div
        class="is-flex is-align-items-center is-size-7 has-text-grey footer-left"
      >
        <div class="select is-small custom-dark-select mr-4 footer-select">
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

        <span class="footer-info text-center">
          Showing {{ startItem }} - {{ endItem }} of {{ data.totalElements }}
        </span>
      </div>

      <div class="is-flex is-align-items-center footer-right">
        <span class="mr-3 is-size-7 has-text-grey footer-page-info">
          Page {{ pagination.page }} of {{ totalPages }}
        </span>

        <div class="buttons has-addons mb-0 custom-pagination">
          <button
            class="button is-small"
            :disabled="pagination.page === 1 || loading"
            @click="handlePageChange(1)"
          >
            <i class="fas fa-angles-left"></i>
          </button>

          <button
            class="button is-small"
            :disabled="pagination.page === 1 || loading"
            @click="handlePageChange(pagination.page - 1)"
          >
            <i class="fas fa-angle-left"></i>
          </button>

          <template v-for="(item, idx) in paginationItems" :key="idx">
            <button
              v-if="typeof item === 'number'"
              class="button is-small"
              :class="{ 'is-active': pagination.page === item }"
              @click="handlePageChange(item)"
            >
              {{ item }}
            </button>

            <span
              v-else
              class="button is-small pagination-ellipsis-btn"
              disabled
            >
              ...
            </span>
          </template>

          <button
            class="button is-small"
            :disabled="data.last || loading || pagination.page === totalPages"
            @click="handlePageChange(pagination.page + 1)"
          >
            <i class="fas fa-angle-right"></i>
          </button>

          <button
            class="button is-small"
            :disabled="data.last || loading || pagination.page === totalPages"
            @click="handlePageChange(totalPages)"
          >
            <i class="fas fa-angles-right"></i>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T">
import { computed, ref, watch, PropType } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { useRouter } from 'vue-router';
import EmptyState from './error/EmptyState.vue';
import ErrorState from './error/ErrorState.vue';

const props = defineProps({
  columns: {
    type: Array as PropType<TableColumn<T>[]>,
    required: true,
  },
  data: {
    type: Object as PropType<PageDto<T>>,
    required: true,
  },
  loading: Boolean,
  pagination: {
    type: Object as PropType<PaginationDto>,
    required: true,
  },
  hasActions: {
    type: Boolean,
    default: false,
  },
  selectable: {
    type: Boolean,
    default: true,
  },
  selected: {
    type: Array as PropType<T[]>,
    default: () => [],
  },
  isError: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits<{
  (e: 'update:pagination', val: PaginationDto): void;
  (e: 'update:selected', val: T[]): void;
  (e: 'request', requestProps: TableRequestDto): void;
  (e: 'row-click', row: T): void;
  (e: 'selection-change', selected: T[]): void;
}>();

const selectedRows = ref<T[]>([...props.selected]);

watch(
  () => props.selected,
  (newVal) => {
    selectedRows.value = [...newVal];
  },
  { deep: true }
);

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

const paginationItems = computed(() => {
  const current = props.pagination.page;
  const total = totalPages.value;

  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const items: (number | string)[] = [];

  items.push(1);

  if (current > 3) {
    items.push('...');
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    if (i !== 1 && i !== total) {
      items.push(i);
    }
  }

  if (current < total - 2) {
    items.push('...');
  }

  items.push(total);

  return items;
});

const emitSelection = () => {
  emit('update:selected', selectedRows.value as T[]);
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

  if (typeof params !== 'function') {
    const paramValue = row[params as keyof T];
    if (paramValue === null || paramValue === undefined || paramValue === '') {
      return;
    }
  }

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
  border: 1px solid var(--color-grey-200);
  border-radius: var(--radius-container);
  overflow: hidden;
  box-shadow: none;
}

.scrollable-table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.table {
  background-color: transparent;
  table-layout: auto;
}

.min-w-action {
  min-width: 100px;
}

.table thead th {
  color: var(--color-text-sub-heading);
  border-bottom: 1px solid var(--color-grey-200);
  padding: 8px 10px;
  background-color: var(--color-white-100);
  height: 51.73px;
  vertical-align: middle;
  white-space: nowrap;
}

.table tbody tr.custom-table-row {
  height: 51.73px;
}

.table tbody td {
  color: var(--color-primary-600);
  vertical-align: middle;
  padding: 7px 10px;
  border-bottom: 1px solid var(--color-grey-100);
  height: 51.73px;
}

.table tbody tr:nth-child(even) {
  background-color: var(--color-grey-50);
}

.table tbody tr:nth-child(odd) {
  background-color: var(--color-white-100);
}

.table tbody tr:hover {
  background-color: var(--color-grey-100);
}

.checkbox-cell {
  width: 68px;
  min-width: 68px;
  padding-left: 24px !important;
  padding-right: 24px !important;
  vertical-align: middle;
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
  background-color: var(--color-white-100);
  border: 1px solid var(--color-grey-300);
  border-radius: var(--radius-control);
  cursor: pointer;
}

.custom-checkbox input:checked ~ .checkmark {
  background-color: var(--color-grey-100);
}

.custom-checkbox input:checked ~ .checkmark:after {
  content: '';
  position: absolute;
  display: block;
  left: 6px;
  top: 2px;
  width: 6px;
  height: 12px;
  border: solid var(--color-grey-600);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

/* Text Truncation */
.table-cell-truncate {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--max-lines, 2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
  overflow-wrap: anywhere;
  line-height: 1.5;
}

.table-cell-truncate.has-tooltip {
  cursor: help;
}

/* Iconoir Sort Icons */
.sort-icon {
  display: inline-flex;
  align-items: center;
}

.iconoir-data-transfer-both path {
  color: var(--color-grey-400);
  opacity: 0.6;
  transition: all 0.2s ease;
}

.iconoir-data-transfer-both path.is-active-arrow {
  color: var(--color-primary-800);
  opacity: 1;
  stroke-width: 2;
}

.table thead th:hover .sort-icon path {
  color: var(--color-grey-600);
}

/* Default Action Button */
.default-action-btn {
  border-radius: var(--radius-control);
  border-color: var(--color-grey-300);
  color: var(--color-grey-600);
}

/* Footer & Pagination */
.table-footer {
  background-color: var(--color-grey-50);
  border-top: 1px solid var(--color-grey-200);
}

.custom-dark-select select {
  background-color: var(--color-grey-600);
  color: white;
  border: none;
  border-radius: var(--radius-control);
  padding: 4px 30px 4px 12px;
  font-size: var(--font-size-c1);
}

.custom-dark-select::after {
  border-color: white !important;
}

.custom-pagination {
  display: inline-flex;
  border: 1px solid var(--color-grey-400);
  border-radius: var(--radius-container);
  overflow: hidden;
  background-color: var(--color-grey-50);
}

.custom-pagination .button {
  border: none;
  border-right: 1px solid var(--color-grey-200);
  border-radius: 0 !important;
  background-color: transparent;
  color: var(--color-grey-600);
  height: 36px;
  padding: 0 10px;
  font-size: var(--font-size-b2);
  box-shadow: none !important;
}

.custom-pagination .button:last-child {
  border-right: none;
}

.custom-pagination .button:hover:not(:disabled) {
  background-color: var(--color-grey-100);
  color: var(--color-primary-900);
}

.custom-pagination .button.is-active {
  font-weight: var(--font-weight-bold);
  color: var(--color-primary-800);
  background-color: var(--color-grey-100);
}

.pagination-ellipsis-btn {
  cursor: default !important;
  background-color: transparent !important;
  color: var(--color-grey-500) !important;
  border-right: 1px solid var(--color-grey-200);
}

.custom-pagination .button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  background-color: transparent;
}

@media screen and (max-width: 768px) {
  .footer-responsive {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem !important;
  }

  .footer-left,
  .footer-right {
    flex-direction: column;
    width: 100%;
    gap: 0.75rem;
  }

  .footer-select {
    margin-right: 0 !important;
  }

  .footer-page-info {
    margin-right: 0 !important;
  }

  .custom-pagination {
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>
