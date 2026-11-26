<template>
  <div>
    <div class="level mb-5">
      <div class="level-left">
        <!-- Container Flex untuk Tombol Back dan Title -->
        <div class="is-flex is-align-items-center" style="gap: 12px">
          <BackButton />
          <h1 class="title is-4 mb-0">{{ pageTitle }}</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="is-flex" style="gap: 5px">
          <Button
            v-if="!isCreateMode"
            color="secondary"
            size="small"
            @click="toggleEditMode"
            permission="employee.education.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="employee.education.delete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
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

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            @click="handleClone"
            permission="employee.education.clone"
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
