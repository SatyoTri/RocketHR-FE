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

    <EducationFormDetail
      v-else
      @submit="handleSave"
      :form="form"
      :isEditMode="isEditMode"
      :is-create-mode="isCreateMode"
    />
  </div>
</template>

<script setup lang="ts">
import EducationFormDetail from '@/components/employee/education/EducationForm.vue';
import FormPageHeader from '@/components/~global/FormPageHeader.vue';
import LoadingState from '@/components/~global/LoadingState.vue';
import { useEducationFormPage } from '@/composables/employee/education/useEducationFormPage';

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
  form,
  handleDelete,
  toggleEditMode,
  handleSave,
  handleClone,
} = useEducationFormPage({
  createRouteName: 'employee-education-create',
  editRouteName: 'employee-education-edit',
  listRouteName: 'employee-education',
});
</script>
