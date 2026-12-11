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
            permission="employee.work-experience.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="employee.work-experience.delete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="work-experience-form"
            :permission="
              isCreateMode
                ? 'employee.work-experience.create'
                : 'employee.work-experience.edit'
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
            permission="employee.work-experience.clone"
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
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import { useWorkExperienceFormPage } from '@/composables/employee/workexperience/useWorkExperienceFormPage';
import AppForm from '@/components/~global/AppForm.vue';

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
