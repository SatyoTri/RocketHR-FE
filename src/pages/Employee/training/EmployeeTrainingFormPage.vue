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
            permission="employee.training.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="employee.training.delete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="training-form"
            :permission="
              isCreateMode
                ? 'employee.training.create'
                : 'employee.training.edit'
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
            permission="employee.training.clone"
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

    <TrainingForm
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
import TrainingForm from '@/components/employee/training/TrainingForm.vue';
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';
import { useTrainingFormPage } from '@/composables/employee/training/useTrainingFormPage';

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
} = useTrainingFormPage({
  createRouteName: 'employee-training-create',
  editRouteName: 'employee-profile-training-edit',
  listRouteName: 'training',
  trainingIdParam: 'trainingId',
});
</script>
