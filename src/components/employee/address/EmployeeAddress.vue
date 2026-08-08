<template>
  <!-- <template>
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
              color="info"
              light
              size="small"
              icon-left="fas fa-pen"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
            >
              Edit
            </Button>

            <Button
              color="danger"
              light
              size="small"
              icon-left="fas fa-trash"
              data-testid="btn-delete"
              @click.stop="handleDelete(row)"
            >
              Delete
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
import { useAddressTablePage } from '@/composables/employee/address/useAddressTablePage';

const props = defineProps<{
  searchKeyword: string;
  employeeId?: string;
}>();

const route = useRoute();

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
  detailRouteName: 'address-detail',
  editRouteName: 'address-edit',
  apiPath:
    route.params.id && typeof route.params.id === 'string'
      ? `/api/hcadmin/addresses/employee/${route.params.id}`
      : '/api/hcadmin/addresses',
  defaultColumns: [
    { key: 'addressCode', label: 'Address No', sortable: false },
    { key: 'address', label: 'Address', sortable: true },
    { key: 'city', label: 'City', sortable: true },
    { key: 'province', label: 'Province', sortable: true },
    { key: 'type', label: 'Type', sortable: true },
    { key: 'primaryFlag', label: 'Primary', sortable: true },
  ],
});

watch(
  () => props.searchKeyword,
  (value) => {
    searchKeyword.value = value;
  },
  { immediate: true }
);

defineExpose({ refreshTable });
</script> -->
</template>
