<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="trainingData"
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
              @click.stop="handleEdit(row)"
              permission="employee.training.edit"
            >
              Edit
            </Button>
            <!-- 
            <Button
              color="danger"
              light
              size="small"
              icon-left="fas fa-trash"
              @click.stop="handleDelete(row)"
              permission="employee.training.delete"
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
import { useTrainingTablePage } from '@/composables/employee/training/useTrainingTablePage';

const props = defineProps<{
  searchKeyword: string;
  employeeId?: string;
}>();

const route = useRoute();
const isEmployeeTraining = route.name === 'employee-training';

const {
  tableRef,
  loading,
  pagination,
  trainingData,
  columns,
  searchKeyword,
  handleEdit,
  handleDelete,
  onRequest,
  handleDetail,
  refreshTable,
} = useTrainingTablePage({
  listRouteName: 'training',
  detailRouteName: 'training-detail',
  employeeScopedDetailRouteName: isEmployeeTraining
    ? 'employee-profile-training-detail'
    : undefined,
  editRouteName: 'training-edit',
  employeeScopedEditRouteName: isEmployeeTraining
    ? 'employee-profile-training-edit'
    : undefined,
  apiPath:
    route.params.id && typeof route.params.id === 'string'
      ? `/api/hcadmin/trainings/employee/${route.params.id}`
      : '/api/hcadmin/trainings',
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
