<template>
  <div>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton></BackButton>
        <div>
          <h1 class="title is-4 mb-1">{{ pageTitle }}</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="is-flex" style="gap: 5px">
          <Button
            v-if="!isCreateMode"
            color="secondary"
            size="small"
            @click="toggleEditMode"
            permission="employee.certification.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="employee.certification.delete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="certification-form"
            :permission="
              isCreateMode
                ? 'employee.certification.create'
                : 'employee.certification.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            @click="handleClone"
            permission="employee.certification.clone"
          >
            Clone
          </Button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">
        Loading data...
      </button>
    </div>

    <CertificationForm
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
import CertificationForm from '@/components/employee/certification/CertificationForm.vue';
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';
import { useCertificationFormPage } from '@/composables/employee/certification/useCertificationFormPage';

const {
  loading,
  saving,
  pageTitle,
  isCreateMode,
  isEditMode,
  isLocked,
  form,
  toggleEditMode,
  handleDelete,
  handleSave,
  handleClone,
} = useCertificationFormPage({
  createRouteName: 'employee-certification-create',
  editRouteName: 'employee-profile-certification-edit',
  listRouteName: 'certification',
  certificationIdParam: 'certificationId',
});
</script>
