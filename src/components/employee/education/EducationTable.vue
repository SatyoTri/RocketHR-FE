<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRows"
        :columns="columns"
        :data="educationData"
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
              permission="employee.education.edit"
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
import type { EducationFilterValues } from '@/components/employee/education/EducationFilter.vue';
import { useEducationTablePage } from '@/composables/employee/education/useEducationTablePage';

const props = defineProps<{
  searchKeyword: string;
  filters?: EducationFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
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
  filters,
  handleEdit,
  handleDelete,
  handleBulkDelete,
  selectedRows,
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
