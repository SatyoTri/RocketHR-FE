<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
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
              color="info"
              light
              size="small"
              icon-left="fas fa-pen"
              data-testid="btn-edit"
              @click.stop="handleEdit(row)"
              permission="employee.work-experience.edit"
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
              permission="employee.work-experience.delete"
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
import { useWorkExperienceTablePage } from '@/composables/employee/workexperience/useWorkExperienceTablePage';

const props = defineProps<{
  searchKeyword: string;
  employeeId?: string;
}>();

const route = useRoute();

const {
  tableRef,
  loading,
  pagination,
  workExperienceData,
  columns,
  searchKeyword,
  handleEdit,
  handleDelete,
  onRequest,
  handleDetail,
  refreshTable,
} = useWorkExperienceTablePage({
  listRouteName: 'work-experience',
  detailRouteName: 'work-experience-detail',
  editRouteName: 'work-experience-edit',
  apiPath:
    route.params.id && typeof route.params.id === 'string'
      ? `/api/hcadmin/workexperiences/employee/${route.params.id}`
      : '/api/hcadmin/workexperiences',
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
