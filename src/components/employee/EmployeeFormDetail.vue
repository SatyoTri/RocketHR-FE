<template>
  <AppForm id="employee-form" @submit="$emit('submit')">
    <EmployeeFormPersonalInfo
      ref="personalInfoRef"
      :form="form"
      :isEditMode="isEditMode"
    />
    <EmployeeFormContactInfo
      ref="contactInfoRef"
      :form="form"
      :isEditMode="isEditMode"
    />
    <EmployeeFormDocumentInfo
      ref="documentInfoRef"
      :form="form"
      :isEditMode="isEditMode"
    />
    <DrivingInformation
      ref="drivingInfoRef"
      :form="form"
      :is-edit-mode="isEditMode"
    />
    <EmployeeOfficeInformation
      ref="officeInfoRef"
      :form="form"
      :is-edit-mode="isEditMode"
    />
    <EmployeeEmergencyContactInformation
      ref="emergencyInfoRef"
      :form="form"
      :is-edit-mode="isEditMode"
    />
  </AppForm>
</template>

<script setup lang="ts">
import EmployeeFormPersonalInfo from './employee-detail/EmployeeFormPersonalInfo.vue';
import EmployeeFormContactInfo from './employee-detail/EmployeeFormContactInfo.vue';
import EmployeeFormDocumentInfo from './employee-detail/EmployeeFormDocumentInfo.vue';
import EmployeeOfficeInformation from './employee-detail/EmployeeOfficeInfomartion.vue';
import { Employee } from './Employee';
import DrivingInformation from './employee-detail/DrivingInformation.vue';
import EmployeeEmergencyContactInformation from './employee-detail/EmployeeEmergencyContactInformation.vue';
import AppForm from '../~global/AppForm.vue';

const props = defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

defineEmits(['submit']);
</script>
