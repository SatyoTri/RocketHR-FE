<template>
  <AppForm id="payroll-element-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="Code"
        v-model="form.code"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Element Group"
        v-model="form.elementGroup"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Element Type"
        v-model="form.elementType"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Payroll Element"
        v-model="form.payrollElement"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Element Value"
        type="number"
        v-model="form.elementValue"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- Dates -->
      <DatePicker
        label="Start Date"
        v-model="form.startDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="End Date"
        v-model="form.endDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- Accounting & Reporting -->
      <CompactField
        label="No COA"
        v-model="form.noCoa"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Tax"
        v-model="form.tax"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="COA Report Group Name"
        v-model="form.coaReportGroupName"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="COA Report Group Name 2"
        v-model="form.coaReportGroupName2"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="SPT Component Group"
        v-model="form.sptComponentGroup"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Payroll Information"
        v-model="form.payrollInformation"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- Sequences -->
      <CompactField
        label="Process Sequence ID"
        type="number"
        v-model="form.processSequenceId"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Process Sequence ID Report"
        type="number"
        v-model="form.processSequenceIdReport"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- Additional Types -->
      <CompactField
        label="Incentive Type"
        v-model="form.insentiveType"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Flag Payroll Payment"
        v-model="form.flagPayrollPayment"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="External ID (Ext ID)"
        v-model="form.extId"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <div class="column is-6"></div>

      <ToggleButton
        label="Is Value?"
        v-model="form.isValue"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Is Net?"
        v-model="form.isNet"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Is Recurring?"
        v-model="form.isRecurring"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Is Prorate?"
        v-model="form.isProrate"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Is Fixed Allowance?"
        v-model="form.isFixedAllowance"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Is Severance?"
        v-model="form.isSeverance"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Is Uang Pisah?"
        v-model="form.isUangPisah"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Is Paythrough?"
        v-model="form.isPaythrough"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Is End Date?"
        v-model="form.isEndDate"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <!-- BPJS Settings -->
      <ToggleButton
        label="BPJS Kes Component?"
        v-model="form.isBpjsKesComponent"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="BPJS TK JP Component?"
        v-model="form.isBpjsTkJpComponent"
        :disabled="!isEditMode"
        column-class="is-6"
        label-key="label"
        value-key="value"
      />

      <!-- Display & Visibility Toggles -->
      <ToggleButton
        label="Display on Payslip?"
        v-model="form.displayOnPayslip"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Display on Monthly Report?"
        v-model="form.displayOnMonthlyReport"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Display on Journal?"
        v-model="form.displayOnJournal"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <ToggleButton
        label="Show on Letter?"
        v-model="form.showOnLetter"
        :disabled="!isEditMode"
        column-class="is-3"
        label-key="label"
        value-key="value"
      />

      <CompactTextArea
        label="Remark"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-12"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import AppForm from '@/components/~global/AppForm.vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import ToggleButton from '@/components/~global/ToggleButton.vue';

import useValidation from '@/composables/validation';
import type { HAPayrollElement } from './payroll-element'; // Sesuaikan lokasi interface-nya

const props = defineProps<{
  form: HAPayrollElement;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
