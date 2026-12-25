<template>
  <div>
    <FormPageHeader
      :title="pageTitle"
      form-id="certification-form"
      :is-create-mode="isCreateMode"
      :is-edit-mode="isEditMode"
      :saving="saving"
      :permissions="permissions"
      @toggle-edit="toggleEditMode"
      @delete="handleDelete"
      @clone="handleClone"
    />

    <LoadingState v-if="loading" />

    <CertificationForm
      v-else
      :form="form"
      @submit="handleSave"
      :isEditMode="isEditMode"
      :is-create-mode="isCreateMode"
      @update:file="setCertificationFile"
    />
  </div>
</template>

<script setup lang="ts">
import CertificationForm from '@/components/employee/certification/CertificationForm.vue';
import FormPageHeader from '@/components/~global/FormPageHeader.vue';
import LoadingState from '@/components/~global/LoadingState.vue';
import { useCertificationFormPage } from '@/composables/employee/certification/useCertificationFormPage';

const permissions = {
  create: 'employee.certification.create',
  edit: 'employee.certification.edit',
  delete: 'employee.certification.delete',
  clone: 'employee.certification.clone',
};

const {
  loading,
  saving,
  pageTitle,
  isCreateMode,
  isEditMode,
  form,
  setCertificationFile,
  toggleEditMode,
  handleSave,
  handleClone,
  handleDelete,
} = useCertificationFormPage({
  createRouteName: 'certification-create',
  editRouteName: 'certification-edit',
  listRouteName: 'certification',
});
</script>
