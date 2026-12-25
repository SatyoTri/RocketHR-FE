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
      @submit="handleSave"
      :is-create-mode="isCreateMode"
      :is-locked="isLocked"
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
  isLocked,
  form,
  handleDelete,
  toggleEditMode,
  handleSave,
  handleClone,
} = useWorkExperienceFormPage({
  createRouteName: 'employee-work-experience-create',
  editRouteName: 'employee-profile-work-experience-edit',
  listRouteName: 'work-experience',
  workExperienceIdParam: 'workExperienceId',
});
</script>
