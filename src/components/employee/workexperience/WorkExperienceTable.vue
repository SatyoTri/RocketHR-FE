<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRows"
        :columns="columns"
        :data="workExperienceData"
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
              permission="employee.work-experience.edit"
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
import type { WorkExperienceFilterValues } from '@/components/employee/workexperience/WorkExperienceFilter.vue';
import { useWorkExperienceTablePage } from '@/composables/employee/workexperience/useWorkExperienceTablePage';

const props = defineProps<{
  searchKeyword: string;
  filters?: WorkExperienceFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
}>();

const route = useRoute();
const isEmployeeWorkExperience = route.name === 'employee-work-experience';

const {
  tableRef,
  loading,
  pagination,
  workExperienceData,
  columns,
  searchKeyword,
  filters,
  selectedRows,
  handleEdit,
  handleBulkDelete,
  handleDelete,
  onRequest,
  handleDetail,
  refreshTable,
} = useWorkExperienceTablePage({
  listRouteName: 'work-experience',
  detailRouteName: 'work-experience-detail',
  employeeScopedDetailRouteName: isEmployeeWorkExperience
    ? 'employee-profile-work-experience-detail'
    : undefined,
  editRouteName: 'work-experience-edit',
  employeeScopedEditRouteName: isEmployeeWorkExperience
    ? 'employee-profile-work-experience-edit'
    : undefined,
  apiPath:
    route.params.id && typeof route.params.id === 'string'
      ? `/api/hcadmin/workexperiences/employee/${route.params.id}`
      : '/api/hcadmin/workexperiences',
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
