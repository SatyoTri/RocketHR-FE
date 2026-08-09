<template>
  <AppForm id="training-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <SingleSelect
        label="Employee"
        v-model="form.employeeId"
        url="/api/hcadmin/employees"
        label-key="name"
        value-key="employeeId"
        placeholder="Type to search employees..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode || !isCreateMode || isLocked"
        :required="false"
        :initial-label="form.employeeName"
      />

      <CompactField
        label="Training Course"
        v-model="form.trainingCourse"
        :disabled="!isEditMode"
        required
        column-class="is-6"
      />

      <CompactField
        label="Training Institution"
        v-model="form.trainingInstitution"
        :disabled="!isEditMode"
        required
        column-class="is-6"
      />

      <CompactField
        label="Start Date"
        v-model="form.startDate"
        type="date"
        :disabled="!isEditMode"
        required
        column-class="is-6"
      />

      <CompactField
        label="End Date"
        v-model="form.endDate"
        type="date"
        :disabled="!isEditMode"
        required
        column-class="is-6"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';

import type { TrainingDto } from './training';
import AppForm from '@/components/~global/AppForm.vue';

defineProps<{
  form: TrainingDto;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();

defineEmits(['submit']);
</script>

<style scoped></style>
