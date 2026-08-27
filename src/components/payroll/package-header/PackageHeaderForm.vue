<template>
  <AppForm id="package-header-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <SingleSelect
        label="Company"
        v-model="form.companyId"
        url="/api/hcadmin/companies"
        label-key="name"
        value-key="id"
        placeholder="Type to search company..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.company?.name"
        redirect-route-name="company-detail"
      />

      <CompactField
        label="Salary Slip Name"
        v-model="form.salarySlipName"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- <SingleSelect
        label="Payroll Code"
        v-model="form.payrollCodeId"
        url="/api/hcadmin/payroll-codes"
        label-key="name"
        value-key="id"
        placeholder="Type to search payroll code..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.payrollCode?.name"
        redirect-route-name="payroll-code-detail"
      /> -->

      <CheckBox
        label="Severance Type"
        v-model="form.isSeverenceType"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="booleanOptions"
      />

      <CheckBox
        label="Run Jamsostek"
        v-model="form.runJamsostek"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="booleanOptions"
      />

      <!-- Dates -->
      <DatePicker
        label="Payment Start Date"
        v-model="form.paymentStartDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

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
import CheckBox from '@/components/~global/CheckBox.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { PackageHeader } from './package-header';

defineProps<{
  form: PackageHeader;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

const booleanOptions = [
  { label: 'Yes', value: true },
  { label: 'No', value: false },
];

defineEmits(['submit']);

const { required } = useValidation();
</script>
