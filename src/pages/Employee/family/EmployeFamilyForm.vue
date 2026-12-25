<template>
  <div>
    <FormPageHeader
      :title="pageTitle"
      form-id="family-form"
      :is-create-mode="isCreateMode"
      :is-edit-mode="isEditMode"
      :saving="saving"
      :permissions="permissions"
      @toggle-edit="toggleEditMode"
      @delete="handleDelete"
      @clone="handleClone"
    />

    <LoadingState v-if="loading" />

    <FamilyFormDetail
      v-else
      :form="form"
      :isEditMode="isEditMode"
      :is-create-mode="isCreateMode"
      :is-locked="isLocked"
      @submit="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
import FamilyFormDetail from '@/components/employee/family/FamilyForm.vue';
import FormPageHeader from '@/components/~global/FormPageHeader.vue';
import LoadingState from '@/components/~global/LoadingState.vue';
import { useFamilyFormPage } from '@/composables/employee/family/useFamilyFormPage';

const permissions = {
  create: 'employee.family.create',
  edit: 'employee.family.edit',
  delete: 'employee.family.delete',
  clone: 'employee.family.clone',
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
} = useFamilyFormPage({
  createRouteName: 'employee-family-create',
  editRouteName: 'employee-profile-family-edit',
  listRouteName: 'family',
  familyIdParam: 'familyId',
});
</script>
