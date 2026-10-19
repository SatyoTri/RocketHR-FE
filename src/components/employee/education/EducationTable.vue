<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="educationData"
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
              permission="employee.education.edit"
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
              permission="employee.education.delete"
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
import { useEducationTablePage } from '@/composables/employee/education/useEducationTablePage';

const props = defineProps<{
  searchKeyword: string;
  employeeId?: string;
}>();

const route = useRoute();

const isEducationEmployee = route.name === 'education-employee';

const {
  tableRef,
  loading,
  pagination,
  educationData,
  columns,
  searchKeyword,
  handleEdit,
  handleDelete,
  onRequest,
  handleDetail,
  refreshTable,
} = useEducationTablePage({
  listRouteName: 'employee-education',
  detailRouteName: isEducationEmployee
    ? 'employee-profile-education-detail'
    : 'employee-education-detail',
  editRouteName: 'employee-education-edit',
  employeeScopedDetailRouteName: isEducationEmployee
    ? 'employee-profile-education-detail'
    : undefined,
  employeeScopedEditRouteName: isEducationEmployee
    ? 'employee-profile-education-edit'
    : undefined,
  employeeDetailRouteName: 'employee-detail',
  apiPath:
    route.name === 'education-employee' && route.params.id
      ? `/api/hcadmin/educations/employee/${route.params.id}`
      : '/api/hcadmin/educations',
});

watch(
  () => props.searchKeyword,
  (value) => {
    searchKeyword.value = value;
  },
  { immediate: true }
);

defineExpose({
  refreshTable,
});
</script>
