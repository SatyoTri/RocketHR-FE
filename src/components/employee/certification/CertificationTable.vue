<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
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
              color="info"
              light
              size="small"
              icon-left="fas fa-pen"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="employee.certification.edit"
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
              permission="employee.certification.delete"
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
import { useCertificationTablePage } from '@/composables/employee/certification/useCertificationTablePage';

const props = defineProps<{
  searchKeyword: string;
  employeeId?: string;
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
  handleEdit,
  handleDelete,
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
