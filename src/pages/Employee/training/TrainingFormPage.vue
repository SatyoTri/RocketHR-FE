<template>
  <div>
    <FormPageHeader
      :title="pageTitle"
      form-id="training-form"
      :is-create-mode="isCreateMode"
      :is-edit-mode="isEditMode"
      :saving="saving"
      :permissions="permissions"
      @toggle-edit="toggleEditMode"
      @delete="handleDelete"
      @clone="handleClone"
    />

    <LoadingState v-if="loading" />

    <TrainingForm
      v-else
      :form="form"
      :isEditMode="isEditMode"
      :is-create-mode="isCreateMode"
      @submit="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
import TrainingForm from '@/components/employee/training/TrainingForm.vue';
import FormPageHeader from '@/components/~global/FormPageHeader.vue';
import LoadingState from '@/components/~global/LoadingState.vue';
import { useTrainingFormPage } from '@/composables/employee/training/useTrainingFormPage';

const permissions = {
  create: 'employee.training.create',
  edit: 'employee.training.edit',
  delete: 'employee.training.delete',
  clone: 'employee.training.clone',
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
} = useTrainingFormPage({
  createRouteName: 'training-create',
  editRouteName: 'training-edit',
  listRouteName: 'training',
});
</script>
