<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        v-model:selected="selectedRows"
        :columns="columns"
        :data="familyData"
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
              permission="employee.family.edit"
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
import type { FamilyFilterValues } from '@/components/employee/family/FamilyFilter.vue';
import { useFamilyTablePage } from '@/composables/employee/family/useFamilyTablePage';

const props = defineProps<{
  searchKeyword: string;
  filters?: FamilyFilterValues;
  employeeId?: string;
}>();

const emit = defineEmits<{
  refreshed: [timestamp: number];
}>();

const route = useRoute();
const isEmployeeFamily = route.name === 'employee-family';

const {
  tableRef,
  loading,
  pagination,
  familyData,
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
} = useFamilyTablePage({
  listRouteName: 'family',
  detailRouteName: 'family-detail',
  employeeScopedDetailRouteName: isEmployeeFamily
    ? 'employee-profile-family-detail'
    : undefined,
  editRouteName: 'family-edit',
  employeeScopedEditRouteName: isEmployeeFamily
    ? 'employee-profile-family-edit'
    : undefined,
  apiPath:
    route.params.id && typeof route.params.id === 'string'
      ? `/api/hcadmin/families/employee/${route.params.id}`
      : '/api/hcadmin/families',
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
