<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRows"
        :columns="columns"
        :data="addressData"
        :loading="loading"
        :has-actions="true"
        :selectable="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="secondary"
              data-testid="btn-edit"
              permission="employee.address.edit"
              @click.stop="handleEdit(row)"
            >
              Edit
            </Button>
          </div>
        </template>
      </BaseTable>
    </div>
  </section>
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { useRoute } from 'vue-router';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import type { AddressFilterValues } from '@/components/employee/address/AddressFilter.vue';
import { useAddressTablePage } from '@/composables/employee/address/useAddressTablePage';

const props = defineProps<{
  searchKeyword: string;
  filters?: AddressFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
}>();

const route = useRoute();
const isEmployeeAddress = route.name === 'employee-address';

const {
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
} = useAddressTablePage({
  listRouteName: 'employee-address',
  detailRouteName: isEmployeeAddress
    ? 'employee-address-detail'
    : 'address-detail',
  employeeScopedDetailRouteName: isEmployeeAddress
    ? 'employee-address-detail'
    : undefined,
  editRouteName: 'address-edit',
  employeeScopedEditRouteName: isEmployeeAddress
    ? 'employee-address-edit'
    : undefined,
  apiPath:
    route.params.id && typeof route.params.id === 'string'
      ? `/api/hcadmin/addresses/employee/${route.params.id}`
      : '/api/hcadmin/addresses',
  onRefreshed: (timestamp) => emit('refreshed', timestamp),
});

watch(
  () => props.searchKeyword,
  (value) => {
    searchKeyword.value = value;
  },
  { immediate: true }
);

watch(
  () => props.filters,
  (value) => {
    if (value) {
      filters.value = value;
    }
  },
  { deep: true, immediate: true }
);

defineExpose({ refreshTable, handleBulkDelete, selectedRows });
</script>
