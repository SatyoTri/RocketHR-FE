<template>
  <AppForm id="work-experience-form" @submit="$emit('submit')">
    <!-- 1. Employment Detail -->
    <CollabsibleSection
      title="Working Experience Information"
      :default-open="true"
    >
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          v-if="!isEditMode"
          label="Work Experience No"
          v-model="form.workExperienceCode"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <SingleSelect
          label="Employee"
          v-model="form.employeeId"
          url="/api/hcadmin/employees"
          label-key="name"
          value-key="id"
          placeholder="Type to search employees..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode || !isCreateMode || isLocked"
          :required="false"
          :initial-label="form.employeeName"
          :rules="[required]"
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
          column-class="is-4"
          :disabled="true"
          :initial-label="form.employmentName"
          redirect-route-name="employment-detail"
        />

        <CompactField
          label="Job Title"
          v-model="form.jobTittle"
          :disabled="!isEditMode"
          required
          column-class="is-4"
          :rules="[required]"
        />

        <Dropdown
          label="Start Year"
          v-model="form.startYear"
          :options="yearOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-4"
          :rules="[required]"
        />

        <Dropdown
          label="End Year"
          v-model="form.endYear"
          :options="yearOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-4"
          :rules="[required]"
        />
        <CompactField
          label="Resignation Reason"
          v-model="form.resignationReason"
          :disabled="!isEditMode"
          column-class="is-4"
        />
        <CompactTextArea
          label="Job Description"
          v-model="form.jobDescription"
          :disabled="!isEditMode"
          column-class="is-6"
        />
        <CompactTextArea
          label="Achievement"
          v-model="form.achievement"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- 2. Company Information -->
    <CollabsibleSection title="Company Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Company Name"
          v-model="form.companyName"
          :disabled="!isEditMode"
          column-class="is-6"
        />
        <CompactField
          label="Company Phone"
          v-model="form.companyPhone"
          :disabled="!isEditMode"
          column-class="is-6"
          type="number"
        />

        <CompactTextArea
          label="Company Address"
          v-model="form.companyAddress"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>

    <!-- 3. Job Description & Employment Exit -->
    <CollabsibleSection title="Salary Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Last Salary"
          v-model="form.lastSalary"
          :disabled="!isEditMode"
          column-class="is-4"
          numeric-only
          :decimal-places="2"
        />
        <CompactField
          label="Start Salary"
          v-model="form.startSalary"
          :disabled="!isEditMode"
          column-class="is-4"
          numeric-only
          :decimal-places="2"
        />
        <CompactField
          label="Salary Type"
          v-model="form.salaryType"
          :disabled="!isEditMode"
          column-class="is-4"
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
    title="Work Experience History"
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
import Dropdown from '@/components/~global/Dropdown.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import AppForm from '@/components/~global/AppForm.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '../employee-detail/CollabsibleSection.vue';

import { WorkExperienceDto } from './work-experience';
import { GenderEnum } from '../family/family.js';
import useValidation from '@/composables/validation.js';

defineProps<{
  form: WorkExperienceDto;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();

defineEmits(['submit']);

const currentYear = new Date().getFullYear();

const { required } = useValidation();

const yearOptions = Array.from({ length: 50 }, (_, i) => {
  const year = currentYear - i;

  return {
    value: String(year),
    label: String(year),
  };
});

const genderOptions = Object.values(GenderEnum).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));
</script>

<style scoped></style>
