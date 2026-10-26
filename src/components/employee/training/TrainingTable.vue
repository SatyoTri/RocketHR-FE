<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRows"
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
              color="secondary"
              @click.stop="handleEdit(row)"
              permission="employee.training.edit"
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
import type { TrainingFilterValues } from '@/components/employee/training/TrainingFilter.vue';
import { useTrainingTablePage } from '@/composables/employee/training/useTrainingTablePage';

const props = defineProps<{
  searchKeyword: string;
  filters?: TrainingFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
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
  filters,
  selectedRows,
  handleEdit,
  handleDelete,
  handleBulkDelete,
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

defineExpose({
  refreshTable,
  handleBulkDelete,
  selectedRows,
});
</script>
