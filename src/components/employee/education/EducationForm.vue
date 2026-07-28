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
      :disabled="!isEditMode || !isCreateMode"
      :required="false"
      :initial-label="form.fullName"
    />

    <CompactField
      label="Institution Name"
      v-model="form.institutionName"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <Dropdown
      label="Education Type"
      v-model="form.educationType"
      :options="educationTypeOptions"
      label-key="label"
      value-key="value"
      :disabled="!isEditMode"
      required
      column-class="is-6"
      :initial-label="form.educationType"
    />
    <CompactField
      label="Faculty"
      v-model="form.faculty"
      :disabled="!isEditMode"
      column-class="is-6"
    />
    <CompactField
      label="Major"
      v-model="form.major"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <CompactField
      label="Country"
      v-model="form.country"
      :disabled="!isEditMode"
      column-class="is-4"
    />
    <CompactField
      label="State/Province"
      v-model="form.stateOrProvince"
      :disabled="!isEditMode"
      column-class="is-4"
    />
    <CompactField
      label="City"
      v-model="form.city"
      :disabled="!isEditMode"
      column-class="is-4"
    />

    <CompactField
      label="Start Month"
      v-model="form.startMonth"
      :disabled="!isEditMode"
      column-class="is-3"
    />
    <CompactField
      label="Start Year"
      v-model="form.startYear"
      :disabled="!isEditMode"
      column-class="is-3"
    />
    <CompactField
      label="End Month"
      v-model="form.endMonth"
      :disabled="!isEditMode"
      column-class="is-3"
    />
    <CompactField
      label="End Year"
      v-model="form.endYear"
      :disabled="!isEditMode"
      column-class="is-3"
    />

    <CompactField
      label="GPA Scale"
      v-model="form.gpaScale"
      :disabled="!isEditMode"
      column-class="is-6"
    />
    <CompactField
      label="GPA"
      v-model="form.gpa"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="Certification No"
      v-model="form.certificationNo"
      :disabled="!isEditMode"
      column-class="is-6"
    />
    <CompactField
      label="Certificate Date"
      v-model="form.certificateDate"
      type="date"
      :disabled="!isEditMode"
      column-class="is-6"
    />
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import { EducationType, EducationDto } from './education';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import Dropdown from '@/components/~global/Dropdown.vue';

defineProps<{
  form: EducationDto;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

const educationTypeOptions = Object.values(EducationType).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));
</script>

<style scoped></style>
