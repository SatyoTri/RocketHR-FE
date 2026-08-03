<template>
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
      :disabled="!isEditMode || isLocked"
      :required="false"
      :initial-label="form.employeeName"
    />

    <CompactField
      label="Certification Name"
      v-model="form.name"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <CompactField
      label="Type"
      v-model="form.type"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <CompactField
      label="Certificate No"
      v-model="form.no"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="Principle"
      v-model="form.principle"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="Certification Date"
      v-model="form.date"
      type="date"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <CompactField
      label="Expired Date"
      v-model="form.expired"
      type="date"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="File Path"
      v-model="form.filePath"
      :disabled="!isEditMode"
      column-class="is-12"
    />

    <CompactTextArea
      label="Description"
      v-model="form.description"
      :disabled="!isEditMode"
      column-class="is-12"
    />
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';

import type { CertificationDto } from './certification';

defineProps<{
  form: CertificationDto;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();
</script>

<style scoped></style>
