<template>
  <AppForm id="training-form" @submit="$emit('submit')">
    <!-- 1. Training Information -->
    <CollabsibleSection title="Training Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Employee"
          v-model="form.employeeId"
          url="/api/hcadmin/employees"
          label-key="name"
          value-key="id"
          placeholder="Type to search employees..."
          :column-class="!isEditMode && !isCreateMode ? 'is-6' : 'is-12'"
          :searchable="true"
          :disabled="!isEditMode || !isCreateMode || isLocked"
          :required="false"
          :initial-label="form.employeeName"
          redirect-route-name="employee-detail"
        />

        <SingleSelect
          v-if="!isEditMode && !isCreateMode"
          label="Employee No"
          :model-value="form.employmentId"
          url="/api/hcadmin/employments"
          label-key="name"
          value-key="id"
          placeholder="-"
          column-class="is-6"
          :disabled="true"
          :initial-label="form.employmentName"
          redirect-route-name="employment-detail"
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
      </div>
    </CollabsibleSection>

    <!-- 2. Training Period -->
    <CollabsibleSection title="Training Period" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <DatePicker
          label="Start Date"
          v-model="form.startDate"
          :disabled="!isEditMode"
          required
          column-class="is-6"
        />

        <DatePicker
          label="End Date"
          v-model="form.endDate"
          :disabled="!isEditMode"
          required
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- System Information -->
    <CollabsibleSection
      v-if="!isEditMode"
      title="System Information"
      :default-open="false"
    >
      <div class="columns is-multiline is-variable is-1">
        <SystemInfo
          label="Created By"
          :name="form.createdBy"
          :date="form.createdDate"
          column-class="is-6"
        />

        <SystemInfo
          label="Modified By"
          :name="form.modifiedBy"
          :date="form.modifiedDate"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>
  </AppForm>

  <CollabsibleSection
    v-if="!isEditMode && form.id"
    title="Training History"
    :default-open="false"
  >
    <HistoryTable
      type="employee"
      label=""
      :entity-id="form.id"
      :show-divider="true"
    />
  </CollabsibleSection>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '../employee-detail/CollabsibleSection.vue';

import type { TrainingDto } from './training';

defineProps<{
  form: TrainingDto;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();

defineEmits(['submit']);
</script>

<style scoped></style>
