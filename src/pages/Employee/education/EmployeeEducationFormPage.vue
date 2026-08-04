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
            color="info"
            size="small"
            icon-left="fas fa-save"
            :loading="saving"
            @click="handleSave"
            permission="employee.education.create"
          >
            Create
          </Button>
        </div>
      </div>
    </div>

    <EmployeeEducationForm
      :form="form"
      :is-edit-mode="isEditMode"
      :is-create-mode="isCreateMode"
    />
  </div>
</template>

<script setup lang="ts">
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';
import EmployeeEducationForm from '@/components/employee/education/EmployeeEducationForm.vue';
import { useEducationFormPage } from '@/composables/employee/education/useEducationFormPage';

const { pageTitle, saving, isCreateMode, isEditMode, form, handleSave } =
  useEducationFormPage({
    createRouteName: 'education-employee-create',
    editRouteName: 'employee-education-edit',
    listRouteName: 'education-employee',
  });
</script>
