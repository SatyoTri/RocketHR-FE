<template>
  <div>
    <FormPageHeader
      :title="pageTitle"
      form-id="education-form"
      :is-create-mode="isCreateMode"
      :is-edit-mode="isEditMode"
      :saving="saving"
      :permissions="permissions"
      @toggle-edit="toggleEditMode"
      @delete="handleDelete"
      @clone="handleClone"
    />

    <LoadingState v-if="loading" />

    <EducationForm
      v-else
      @submit="handleSave"
      :form="form"
      :isEditMode="isEditMode"
      :is-create-mode="isCreateMode"
      :is-locked="isLocked"
    />
  </div>
</template>

<script setup lang="ts">
import FormPageHeader from '@/components/~global/FormPageHeader.vue';
import LoadingState from '@/components/~global/LoadingState.vue';
import { useEducationFormPage } from '@/composables/employee/education/useEducationFormPage';
import EducationForm from '@/components/employee/education/EducationForm.vue';

const permissions = {
  create: 'employee.education.create',
  edit: 'employee.education.edit',
  delete: 'employee.education.delete',
  clone: 'employee.education.clone',
};

const {
  loading,
  saving,
  pageTitle,
  isCreateMode,
  isEditMode,
  isLocked,
  form,
  toggleEditMode,
  handleSave,
  handleClone,
  handleDelete,
} = useEducationFormPage({
  createRouteName: 'education-employee-create',
  editRouteName: 'employee-profile-education-edit',
  listRouteName: 'education-employee',
  educationIdParam: 'educationId',
});
</script>
