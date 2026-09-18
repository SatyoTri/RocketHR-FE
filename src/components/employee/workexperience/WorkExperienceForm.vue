<template>
  <AppForm id="work-experience-form" @submit="$emit('submit')">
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
        label="Company Name"
        v-model="form.companyName"
        :disabled="!isEditMode"
        required
        column-class="is-6"
      />

      <CompactField
        label="Job Title"
        v-model="form.jobTittle"
        :disabled="!isEditMode"
        required
        column-class="is-6"
      />

      <Dropdown
        label="Start Year"
        v-model="form.startYear"
        :options="yearOptions"
        label-key="label"
        value-key="value"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <Dropdown
        label="End Year"
        v-model="form.endYear"
        :options="yearOptions"
        label-key="label"
        value-key="value"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Company Phone"
        v-model="form.companyPhone"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactTextArea
        label="Company Address"
        v-model="form.companyAddress"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactTextArea
        label="Job Description"
        v-model="form.jobDescription"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactField
        label="Achievement"
        v-model="form.achievement"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactField
        label="Resignation Reason"
        v-model="form.resignationReason"
        :disabled="!isEditMode"
        column-class="is-12"
      />
    </div>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="employee"
    label="Work Experience History"
    :entity-id="form.id"
    :show-divider="true"
    class="mt-6"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';

import { WorkExperienceDto } from './work-experience';
import Dropdown from '@/components/~global/Dropdown.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import AppForm from '@/components/~global/AppForm.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

const currentYear = new Date().getFullYear();

const yearOptions = Array.from({ length: 50 }, (_, i) => {
  const year = currentYear - i;

  return {
    value: String(year),
    label: String(year),
  };
});

defineEmits(['submit']);

defineProps<{
  form: WorkExperienceDto;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();
</script>

<style scoped></style>
