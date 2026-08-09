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
          <!-- Edit / Cancel Button -->
          <Button
            v-if="!isCreateMode"
            color="link"
            size="small"
            icon-left="fas fa-edit"
            @click="toggleEditMode"
            permission="employee.education.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}dcvxcvvxvxcxcvcxv
          </Button>

          <!-- Create / Save Button -->
          <Button
            v-if="isEditMode"
            color="info"
            size="small"
            icon-left="fas fa-save"
            :loading="saving"
            type="submit"
            form="education-form"
            :permission="
              isCreateMode
                ? 'employee.education.create'
                : 'employee.education.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <!-- Clone Button -->
          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            icon-left="fas fa-copy"
            :loading="saving"
            @click="handleClone"
            permission="employee.education.clone"
          >
            Clone
          </Button>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">
        Loading data...
      </button>
    </div>

    <!-- Form Detail Component -->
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
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';
import { useEducationFormPage } from '@/composables/employee/education/useEducationFormPage';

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
} = useEducationFormPage({
  createRouteName: 'employee-education-create',
  editRouteName: 'employee-education-edit',
  listRouteName: 'employee-education',
});
</script>
