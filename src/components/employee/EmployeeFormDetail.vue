<template>
  <section>
    <EmployeeFormPersonalInfo :form="form" :isEditMode="isEditMode" />
    <EmployeeFormContactInfo :form="form" :isEditMode="isEditMode" />
    <EmployeeFormDocumentInfo :form="form" :isEditMode="isEditMode" />
    <DrivingInformation :form="form" :is-edit-mode="isEditMode" />
    <EmployeeOfficeInformation :form="form" :is-edit-mode="isEditMode" />
    <EmployeeEmergencyContactInformation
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
import { useRoute } from 'vue-router';
import { Employee } from './Employee';
import DrivingInformation from './employee-detail/DrivingInformation.vue';
import EmployeeEmergencyContactInformation from './employee-detail/EmployeeEmergencyContactInformation.vue';

const props = defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

const route = useRoute();
</script>
