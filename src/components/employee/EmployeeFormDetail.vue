<template>
  <section>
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
  </section>
</template>

<script setup lang="ts">
import EmployeeFormPersonalInfo from './employee-detail/EmployeeFormPersonalInfo.vue';
import EmployeeFormContactInfo from './employee-detail/EmployeeFormContactInfo.vue';
import EmployeeFormDocumentInfo from './employee-detail/EmployeeFormDocumentInfo.vue';
import EmployeeOfficeInformation from './employee-detail/EmployeeOfficeInfomartion.vue';
import { ref } from 'vue';
import { Employee } from './Employee';
import DrivingInformation from './employee-detail/DrivingInformation.vue';
import EmployeeEmergencyContactInformation from './employee-detail/EmployeeEmergencyContactInformation.vue';

const props = defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

const personalInfoRef = ref<any>(null);
const contactInfoRef = ref<any>(null);
const documentInfoRef = ref<any>(null);
const drivingInfoRef = ref<any>(null);
const officeInfoRef = ref<any>(null);
const emergencyInfoRef = ref<any>(null);

const validateForm = (): boolean => {
  let isValid = true;
  if (
    personalInfoRef.value?.validateForm &&
    !personalInfoRef.value.validateForm()
  ) {
    isValid = false;
  }
  if (
    contactInfoRef.value?.validateForm &&
    !contactInfoRef.value.validateForm()
  ) {
    isValid = false;
  }
  if (
    documentInfoRef.value?.validateForm &&
    !documentInfoRef.value.validateForm()
  ) {
    isValid = false;
  }
  if (
    drivingInfoRef.value?.validateForm &&
    !drivingInfoRef.value.validateForm()
  ) {
    isValid = false;
  }
  if (
    officeInfoRef.value?.validateForm &&
    !officeInfoRef.value.validateForm()
  ) {
    isValid = false;
  }
  if (
    emergencyInfoRef.value?.validateForm &&
    !emergencyInfoRef.value.validateForm()
  ) {
    isValid = false;
  }
  return isValid;
};

defineExpose({ validateForm });
</script>
