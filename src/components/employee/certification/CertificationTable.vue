<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRows"
        :columns="columns"
        :data="certificationData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="secondary"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="employee.certification.edit"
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
import type { CertificationFilterValues } from '@/components/employee/certification/CertificationFilter.vue';
import { useCertificationTablePage } from '@/composables/employee/certification/useCertificationTablePage';

const props = defineProps<{
  searchKeyword: string;
  filters?: CertificationFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
}>();

const route = useRoute();
const isEmployeeCertification = route.name === 'employee-certification';

const {
  tableRef,
  loading,
  pagination,
  certificationData,
  columns,
  searchKeyword,
  filters,
  selectedRows,
  handleEdit,
  handleBulkDelete,
  onRequest,
  handleDetail,
  refreshTable,
} = useCertificationTablePage({
  listRouteName: 'certification',
  detailRouteName: 'certification-detail',
  employeeScopedDetailRouteName: isEmployeeCertification
    ? 'employee-profile-certification-detail'
    : undefined,
  editRouteName: 'certification-edit',
  employeeScopedEditRouteName: isEmployeeCertification
    ? 'employee-profile-certification-edit'
    : undefined,
  apiPath:
    route.params.id && typeof route.params.id === 'string'
      ? `/api/hcadmin/certifications/employee/${route.params.id}`
      : '/api/hcadmin/certifications',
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

defineExpose({ refreshTable, selectedRows, handleBulkDelete });
</script>
