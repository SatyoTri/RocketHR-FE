<template>
  <div class="space-y-3.5">
    <div
      class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
    >
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-sm tabular-nums">
          <thead>
            <tr class="border-b border-border bg-surface-subtle">
              <th v-if="selectable" class="w-12 px-4 py-3.5 text-center align-middle">
                <input
                  type="checkbox"
                  class="h-4 w-4 cursor-pointer rounded border-border-strong accent-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring/40"
                  :checked="isAllSelected"
                  @change="toggleAll"
                />
              </th>

              <th
                v-for="(col, index) in columns"
                :key="index"
                class="whitespace-nowrap px-4 py-3.5 text-xs font-bold text-ink-primary select-none"
                :class="col.sortable ? 'cursor-pointer hover:text-brand-action' : ''"
                :style="{ width: col.width }"
                @click="handleSort(col.key, col.sortable)"
              >
                <div class="inline-flex items-center gap-1.5">
                  <span>{{ col.label }}</span>

                  <span
                    v-if="col.sortable"
                    class="inline-flex items-center text-ink-subtle"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7 20V4M7 4L4 7M7 4L10 7"
                        stroke="currentColor"
                        :stroke-width="
                          pagination.sortBy === col.key && !pagination.descending
                            ? 2.2
                            : 1.5
                        "
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        :class="
                          pagination.sortBy === col.key && !pagination.descending
                            ? 'text-brand-action'
                            : 'opacity-50'
                        "
                      />

                      <path
                        d="M17 4V20M17 20L20 17M17 20L14 17"
                        stroke="currentColor"
                        :stroke-width="
                          pagination.sortBy === col.key && pagination.descending
                            ? 2.2
                            : 1.5
                        "
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        :class="
                          pagination.sortBy === col.key && pagination.descending
                            ? 'text-brand-action'
                            : 'opacity-50'
                        "
                      />
                    </svg>
                  </span>
                </div>
              </th>

              <th
                v-if="hasActions"
                class="min-w-[100px] whitespace-nowrap px-4 py-3.5 text-center text-xs font-bold text-ink-primary"
              >
                Actions
              </th>
            </tr>
          </thead>

        <tbody class="divide-y divide-border/70 bg-surface">
          <tr v-if="isError">
            <td :colspan="totalColumns" class="p-0">
              <ErrorState @retry="requestServerInteraction" :showRetry="true" />
            </td>
          </tr>

          <tr v-else-if="loading">
            <td
              :colspan="totalColumns"
              class="px-4 py-12 text-center text-sm text-ink-muted"
            >
              <div class="inline-flex items-center gap-2">
                <i class="fas fa-circle-notch fa-spin text-brand-primary"></i>
                <span>Loading data...</span>
              </div>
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
            class="transition-colors duration-100 hover:bg-canvas/80"
          >
            <!-- Checkbox Cell -->
            <td
              v-if="selectable"
              class="w-12 px-4 py-3 text-center align-middle"
              @click.stop
            >
              <input
                type="checkbox"
                class="h-4 w-4 cursor-pointer rounded border-border-strong accent-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring/40"
                :value="row"
                v-model="selectedRows"
                @change="emitSelection"
              />
            </td>

            <!-- Dynamic Columns -->
            <td
              v-for="(col, colIndex) in columns"
              :key="colIndex"
              class="px-4 py-3 align-middle text-sm text-ink-secondary"
              :style="{ width: col.width }"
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
                  :class="{ 'cursor-help': col.showTooltip }"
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
                  <router-link
                    v-if="col.redirect && buildRedirectLocation(col, row)"
                    :to="buildRedirectLocation(col, row)!"
                    class="cursor-pointer font-medium text-ink-primary underline decoration-border-strong underline-offset-2 transition-colors hover:text-brand-primary hover:decoration-brand-primary"
                  >
                    {{ getCellValue(row, col) ?? '-' }}
                  </router-link>

                  <span v-else-if="col.redirect">
                    {{ getCellValue(row, col) ?? '-' }}
                  </span>

                  <a
                    v-else-if="col.onClick"
                    class="cursor-pointer font-medium text-brand-primary transition-colors hover:text-brand-hover hover:underline"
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
            <td v-if="hasActions" class="px-4 py-3 text-center align-middle" @click.stop>
              <div class="inline-flex items-center justify-center gap-1.5">
                <slot name="actions" :row="row">
                  <button
                    type="button"
                    class="inline-flex h-8 cursor-pointer items-center rounded-md border border-border-strong bg-surface px-2.5 text-xs font-medium text-ink-primary transition-colors hover:bg-surface-subtle"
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
    </div>

    <!-- Separate Floating Pagination Card -->
    <div
      class="flex flex-col items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-3 shadow-card md:flex-row"
    >
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs text-ink-muted">
        <select
          class="h-8 cursor-pointer rounded-lg border border-brand-primary bg-brand-primary px-3 pr-7 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-brand-ring/30"
          :value="pagination.rowsPerPage"
          @change="handleRowsPerPageChange"
        >
          <option
            v-for="size in [5, 10, 25, 50, 100]"
            :key="size"
            :value="size"
            class="bg-surface text-ink-primary"
          >
            {{ size }} per Page
          </option>
        </select>

        <span class="tabular-nums">
          Showing
          <strong class="font-semibold text-ink-primary">{{ startItem }}</strong>–<strong class="font-semibold text-ink-primary">{{ endItem }}</strong>
          of
          <strong class="font-semibold text-ink-primary">{{ data.totalElements }}</strong>
        </span>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-3">
        <span class="text-xs tabular-nums text-ink-muted">
          Page {{ pagination.page }} of {{ totalPages }}
        </span>

        <div class="inline-flex items-center gap-1.5">
          <button
            type="button"
            class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-xs text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="pagination.page === 1 || loading"
            aria-label="First page"
            @click="handlePageChange(1)"
          >
            <i class="fas fa-angles-left"></i>
          </button>

          <button
            type="button"
            class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-xs text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="pagination.page === 1 || loading"
            aria-label="Previous page"
            @click="handlePageChange(pagination.page - 1)"
          >
            <i class="fas fa-angle-left"></i>
          </button>

          <template v-for="(item, idx) in paginationItems" :key="idx">
            <button
              v-if="typeof item === 'number'"
              type="button"
              class="inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg border px-2.5 text-xs tabular-nums transition-colors"
              :class="
                pagination.page === item
                  ? 'border-brand-primary bg-brand-primary font-semibold text-white shadow-xs'
                  : 'border-border bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-brand-primary'
              "
              @click="handlePageChange(item)"
            >
              {{ item }}
            </button>

            <span
              v-else
              class="inline-flex h-8 min-w-8 select-none items-center justify-center px-1.5 text-xs text-ink-subtle"
            >
              …
            </span>
          </template>

          <button
            type="button"
            class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-xs text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="data.last || loading || pagination.page === totalPages"
            aria-label="Next page"
            @click="handlePageChange(pagination.page + 1)"
          >
            <i class="fas fa-angle-right"></i>
          </button>

          <button
            type="button"
            class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-xs text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="data.last || loading || pagination.page === totalPages"
            aria-label="Last page"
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

const buildRedirectLocation = (col: TableColumn<T>, row: T) => {
  if (!col.redirect) return null;

  const { routeName, params } = col.redirect;

  if (typeof params !== 'function') {
    const paramValue = row[params as keyof T];
    if (paramValue === null || paramValue === undefined || paramValue === '') {
      return null;
    }
    return { name: routeName, params: { id: String(paramValue) } };
  }

  const routeParams = params(row);
  if (
    !routeParams ||
    Object.values(routeParams).some(
      (v) => v === null || v === undefined || v === ''
    )
  ) {
    return null;
  }

  return { name: routeName, params: routeParams };
};

const getCellValue = (row: T, col: TableColumn<T>) => {
  return col.field ? col.field(row) : row[col.key as keyof T];
};
</script>

<style scoped>
/* Multi-line truncation using dynamic --max-lines variable */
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
</style>
