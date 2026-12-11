<template>
  <AppForm id="employee-form" @submit="$emit('submit')">
    <EmployeeFormPersonalInfo
      ref="personalInfoRef"
      :form="form"
      :isEditMode="isEditMode"
      @photo-selected="$emit('photo-selected', $event)"
    />
    <EmployeeInformation
      ref="employeInfoRef"
      :form="form"
      :isEditMode="isEditMode"
    />
    <DrivingInformation
      ref="drivingInfoRef"
      :form="form"
      :is-edit-mode="isEditMode"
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

    <InsuranceInformation
      ref="insuranceInforRef"
      :form="form"
      :isEditMode="isEditMode"
    />

    <PassportInformation
      ref="passportInfoRef"
      :form="form"
      :isEditMode="isEditMode"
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
    v-if="!isEditMode && (form.employeeId || (form as any).id)"
    title="Employee History"
    :default-open="false"
  >
    <HistoryTable
      type="employee"
      label=""
      :entity-id="form.employeeId || (form as any).id"
      :show-divider="true"
    />
  </CollabsibleSection>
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
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '../history/HistoryTable.vue';
import CollabsibleSection from './employee-detail/CollabsibleSection.vue';
import EmployeeInformation from './employee-detail/EmployeeInformation.vue';
import InsuranceInformation from './employee-detail/InsuranceInformation.vue';
import PassportInformation from './employee-detail/PassportInformation.vue';

defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

defineEmits(['submit', 'photo-selected']);
</script>
