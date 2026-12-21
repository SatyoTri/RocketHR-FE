<template>
  <AppForm id="element-value-code-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <Dropdown
        label="Record Type"
        v-model="form.recordType"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="recordTypeOptions"
        :rules="[required]"
      />

      <SingleSelect
        label="Element Name"
        v-model="form.payrollElementId"
        url="/api/hcadmin/payroll-elements"
        label-key="name"
        value-key="id"
        placeholder="Type to search element name..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.payrollElement?.name"
        redirect-route-name="payroll-element-detail"
        :rules="[required]"
      />

      <CompactField
        label="Component Value"
        v-model="form.componentValue"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
        numeric-only
        :decimal-places="2"
      />

      <!-- Dates -->
      <DatePicker
        label="Start Date"
        v-model="form.startDate"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <DatePicker
        label="End Date"
        v-model="form.endDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Position Level"
        v-model="form.positionLevel"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <Dropdown
        label="Assignment Type"
        v-model="form.assignmentType"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="assignmentTypeOptions"
      />

      <Dropdown
        label="Employee Status"
        v-model="form.employeeStatus"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="employeeStatusOptions"
      />

      <CompactField
        label="Exclude Employee Status"
        v-model="form.excludeEmployeeStatus"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <Dropdown
        label="Religion"
        v-model="form.religion"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="religionOptions"
      />

      <CompactField
        label="Marital Status"
        v-model="form.maritalStatus"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="maritalStatusOptions"
      />

      <CompactField
        label="Length of Service"
        v-model="form.lengthOfService"
        type="number"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Length of Service Group"
        v-model="form.lengthOfServiceGroup"
        type="number"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <SingleSelect
        label="Branch Class"
        v-model="form.branchClassId"
        url="/api/hcadmin/branch-classes"
        label-key="name"
        value-key="id"
        placeholder="Type to search branch class..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.branchClass?.name"
        redirect-route-name="branch-class-detail"
      />

      <SingleSelect
        label="Company Office"
        v-model="form.companyOfficeId"
        url="/api/hcadmin/work-locations"
        label-key="name"
        value-key="id"
        placeholder="Type to search company office..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.companyOffice?.name"
        redirect-route-name="work-location-detail"
      />

      <SingleSelect
        label="Home Base"
        v-model="form.homeBaseId"
        url="/api/hcadmin/work-locations"
        label-key="name"
        value-key="id"
        placeholder="Type to search home base..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.homeBase?.name"
        redirect-route-name="work-location-detail"
      />

      <SingleSelect
        label="Grade"
        v-model="form.gradeId"
        url="/api/hcadmin/grades"
        label-key="name"
        value-key="id"
        placeholder="Type to search grade..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.grade?.name"
        redirect-route-name="grade-detail"
      />

      <SingleSelect
        label="Job Title"
        v-model="form.jobTitleId"
        url="/api/hcadmin/job-titles"
        label-key="name"
        value-key="id"
        placeholder="Type to search job title..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.jobTitle?.name"
        redirect-route-name="job-title-detail"
      />

      <SingleSelect
        label="Organization"
        v-model="form.organizationId"
        url="/api/hcadmin/organizations"
        label-key="name"
        value-key="id"
        placeholder="Type to search organization..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="formatOrganizationLabel(form.organization)"
        redirect-route-name="organization-detail"
      />

      <SingleSelect
        label="Position"
        v-model="form.positionId"
        url="/api/hcadmin/positions"
        label-key="name"
        value-key="id"
        placeholder="Type to search position..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="formatPositionLabel(form.position)"
        redirect-route-name="position-detail"
      />

      <SingleSelect
        label="Work Location"
        v-model="form.workLocationId"
        url="/api/hcadmin/work-locations"
        label-key="name"
        value-key="id"
        placeholder="Type to search work location..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.workLocation?.name"
        redirect-route-name="work-location-detail"
      />

      <!-- Additional Details -->
      <CompactField
        label="Segment 1"
        v-model="form.segment1"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Segment 2"
        v-model="form.segment2"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- System Info -->
      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      ></SystemInfo>

      <SystemInfo
        v-if="!isEditMode"
        label="Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      ></SystemInfo>
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';

import {
  ElementValueCode,
  AssignmentType,
  Religion,
  MaritalStatus,
  RecordType,
} from './element-value-code';
import Dropdown from '@/components/~global/Dropdown.vue';
import { AssignmentEmployeeStatus } from '@/components/employment/assignment/assignment';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import {
  formatOrganizationLabel,
  formatPositionLabel,
} from '@/utils/dropdownLabelFormatter';

const props = defineProps<{
  form: ElementValueCode;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

const assignmentTypeOptions = Object.values(AssignmentType).map((value) => ({
  label: value,
  value,
}));

const employeeStatusOptions = Object.values(AssignmentEmployeeStatus).map(
  (value) => ({
    label: value,
    value,
  })
);
const religionOptions = Object.values(Religion).map((value) => ({
  label: value,
  value,
}));

const maritalStatusOptions = Object.values(MaritalStatus).map((value) => ({
  label: value,
  value,
}));

const recordTypeOptions = Object.values(RecordType).map((value) => ({
  label: value,
  value,
}));

defineEmits(['submit']);

const { required } = useValidation();
</script>
