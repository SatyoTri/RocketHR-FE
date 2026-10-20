<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="addressData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="secondary"
              size="small"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="employee.address.edit"
            >
              Edit
            </Button>

            <!-- <Button
              color="danger"
              light
              size="small"
              icon-left="fas fa-trash"
              data-testid="btn-delete"
              @click.stop="handleDelete(row)"
              permission="employee.address.delete"
            >
              Delete
            </Button> -->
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
import { useAddressTablePage } from '@/composables/employee/address/useAddressTablePage';

const props = defineProps<{
  searchKeyword: string;
  employeeId?: string;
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
  handleEdit,
  handleDelete,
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
});

watch(
  () => props.searchKeyword,
  (value) => {
    searchKeyword.value = value;
  },
  { immediate: true }
);

defineExpose({ refreshTable });
</script>
