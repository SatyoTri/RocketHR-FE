<template>
  <div>
    <FormPageHeader
      :title="pageTitle"
      form-id="work-experience-form"
      :is-create-mode="isCreateMode"
      :is-edit-mode="isEditMode"
      :saving="saving"
      :permissions="permissions"
      @toggle-edit="toggleEditMode"
      @delete="handleDelete"
      @clone="handleClone"
    />

    <LoadingState v-if="loading" />

    <WorkExperienceForm
      v-else
      :form="form"
      :isEditMode="isEditMode"
      :is-create-mode="isCreateMode"
      @submit="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
import WorkExperienceForm from '@/components/employee/workexperience/WorkExperienceForm.vue';
import FormPageHeader from '@/components/~global/FormPageHeader.vue';
import LoadingState from '@/components/~global/LoadingState.vue';
import { useWorkExperienceFormPage } from '@/composables/employee/workexperience/useWorkExperienceFormPage';

const permissions = {
  create: 'employee.work-experience.create',
  edit: 'employee.work-experience.edit',
  delete: 'employee.work-experience.delete',
  clone: 'employee.work-experience.clone',
};

const {
  loading,
  saving,
  pageTitle,
  isCreateMode,
  isEditMode,
  form,
  toggleEditMode,
  handleSave,
  handleClone,
  handleDelete,
} = useWorkExperienceFormPage({
  createRouteName: 'work-experience-create',
  editRouteName: 'work-experience-edit',
  listRouteName: 'work-experience',
});
</script>
