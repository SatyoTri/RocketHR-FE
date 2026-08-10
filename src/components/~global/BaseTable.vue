<template>
  <div class="box p-0">
    <div class="table-container">
      <table class="table is-fullwidth is-hoverable is-striped is-size-7 mb-0">
        <thead>
          <tr class="has-background-light">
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
                <span v-if="col.sortable" class="icon is-small ml-2">
                  <i
                    class="fas"
                    :class="[
                      pagination.sortBy === col.key
                        ? pagination.descending
                          ? 'fa-sort-down has-text-link'
                          : 'fa-sort-up has-text-link'
                        : 'fa-sort has-text-grey-light',
                    ]"
                  >
                  </i>
                </span>
              </div>
            </th>
            <th v-if="hasActions" class="has-text-centered">Actions</th>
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
            <td
              v-for="(col, colIndex) in columns"
              :key="colIndex"
              class="has-text-black"
            >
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
                <slot name="actions" :row="row"></slot>
              </div>
            </td>
          </tr>
        </tbody>

        <tfoot>
          <tr>
            <th :colspan="totalColumns">
              <div
                class="is-flex is-justify-content-space-between is-align-items-center"
              >
                <div
                  class="is-flex is-align-items-center is-size-7 has-text-grey"
                >
                  <span class="mr-2">Rows per page</span>
                  <div class="select is-small mr-4">
                    <select
                      :value="pagination.rowsPerPage"
                      @change="handleRowsPerPageChange"
                    >
                      <option
                        v-for="size in [5, 10, 25, 50, 100]"
                        :key="size"
                        :value="size"
                      >
                        {{ size }}
                      </option>
                    </select>
                  </div>
                  <span>
                    Showing {{ startItem }} - {{ endItem }} of
                    {{ data.totalElements }}
                  </span>
                </div>
                <div class="buttons has-addons">
                  <button
                    class="button is-small"
                    :disabled="pagination.page === 1 || loading"
                    @click="handlePageChange(pagination.page - 1)"
                  >
                    Previous
                  </button>
                  <button class="button is-small is-static">
                    {{ pagination.page }}
                  </button>
                  <button
                    class="button is-small"
                    :disabled="data.last || loading"
                    @click="handlePageChange(pagination.page + 1)"
                  >
                    Next
                  </button>
                </div>
              </div>
            </th>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T">
import { computed, PropType } from 'vue';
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
});

const totalColumns = computed(
  () => props.columns.length + (props.hasActions ? 1 : 0)
);

const emit = defineEmits<{
  (e: 'update:pagination', val: PaginationDto): void;
  (e: 'request', requestProps: TableRequestDto): void;
  (e: 'row-click', row: T): void;
}>();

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
  triggerRequest({ ...props.pagination, page });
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
      : {
          id: String(row[params as keyof T]),
        };

  router.push({
    name: routeName,
    params: routeParams,
  });
};

const getCellValue = (row: T, col: TableColumn<T>) => {
  return col.field ? col.field(row) : row[col.key as keyof T];
};
</script>

<style scoped>
.table thead th {
  font-weight: 600;
  color: #4a4a4a;
}
.table tbody td {
  color: #363636;
  vertical-align: middle;
}
.table tfoot th {
  border-top: 1px solid #dbdbdb;
  font-weight: normal;
  background: white;
}
.table tbody tr:hover {
  background: #fafafa;
}
</style>
