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
        :rules="[required]"
      />

      <CompactField
        label="Element Group"
        v-model="form.elementGroup"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <Dropdown
        label="Element Type"
        v-model="form.elementType"
        :options="elementTypeOptions"
        label-key="label"
        value-key="value"
        :disabled="!isEditMode"
        column-class="is-6"
        :initial-label="form.elementType"
        :rules="[required]"
      />

      <Dropdown
        label="Payroll Element"
        v-model="form.payrollElement"
        :options="payrollElementTypeOptions"
        label-key="label"
        value-key="value"
        :disabled="!isEditMode"
        column-class="is-6"
        :initial-label="form.payrollElement"
        :rules="[required]"
      />

      <CompactField
        label="Element Value"
        type="number"
        v-model="form.elementValue"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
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

      <CompactField
        label="Process Sequence ID"
        type="number"
        v-model="form.processSequenceId"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactField
        label="Process Sequence ID Report"
        type="number"
        v-model="form.processSequenceIdReport"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <Dropdown
        label="Incentive Type"
        v-model="form.insentiveType"
        :options="insentiveTypeOptions"
        label-key="label"
        value-key="value"
        :disabled="!isEditMode"
        column-class="is-6"
        :initial-label="form.insentiveType"
        :rules="[required]"
      />

      <Dropdown
        label="Flag Payroll Payment"
        v-model="form.flagPayrollPayment"
        :options="flagPayrollPaymentOptions"
        label-key="label"
        value-key="value"
        :disabled="!isEditMode"
        column-class="is-6"
        :initial-label="form.flagPayrollPayment"
      />

      <Dropdown
        label="Payroll Information"
        v-model="form.payrollInformation"
        :options="payrollInformationOptions"
        label-key="label"
        value-key="value"
        :disabled="!isEditMode"
        column-class="is-6"
        :initial-label="form.payrollInformation"
      />

      <Dropdown
        label="Tax"
        v-model="form.tax"
        :options="taxTypeOptions"
        label-key="label"
        value-key="value"
        :disabled="!isEditMode"
        column-class="is-6"
        :initial-label="form.tax"
        :rules="[required]"
      />

      <Dropdown
        label="SPT Component Group"
        v-model="form.sptComponentGroup"
        :options="sptComponentGroupOptions"
        label-key="label"
        value-key="value"
        :disabled="!isEditMode"
        column-class="is-6"
        :initial-label="form.sptComponentGroup"
        :rules="[required]"
      />

      <CompactField
        label="No COA"
        v-model="form.noCoa"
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

      <CheckBox
        label="Is Value?"
        v-model="form.isValue"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Is Net?"
        v-model="form.isNet"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Is Recurring?"
        v-model="form.isRecurring"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Is Prorate?"
        v-model="form.isProrate"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Is Fixed Allowance?"
        v-model="form.isFixedAllowance"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Is Severance?"
        v-model="form.isSeverance"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Is Uang Pisah?"
        v-model="form.isUangPisah"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Is Paythrough?"
        v-model="form.isPaythrough"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Is End Date?"
        v-model="form.isEndDate"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="BPJS Kes Component?"
        v-model="form.isBpjsKesComponent"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="BPJS TK JP Component?"
        v-model="form.isBpjsTkJpComponent"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Display on Payslip?"
        v-model="form.displayOnPayslip"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Display on Monthly Report?"
        v-model="form.displayOnMonthlyReport"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Display on Journal?"
        v-model="form.displayOnJournal"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CheckBox
        label="Show on Letter?"
        v-model="form.showOnLetter"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CompactTextArea
        label="Remark"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-12"
      />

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
import AppForm from '@/components/~global/AppForm.vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import CheckBox from '@/components/~global/CheckBox.vue';
import Dropdown from '@/components/~global/Dropdown.vue';

import useValidation from '@/composables/validation';
import {
  ElementType,
  FlagPayrollPayment,
  HAPayrollElement,
  InsentiveType,
  PayrollElementType,
  PayrollInformation,
  TaxType,
} from './payroll-element';

import SystemInfo from '@/components/~global/SystemInfo.vue';

const props = defineProps<{
  form: HAPayrollElement;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const elementTypeOptions = [
  { label: 'Allowance', value: ElementType.Allowance },
  { label: 'Deduction', value: ElementType.Deduction },
  { label: 'Benefit', value: ElementType.Benefit },
];

const taxTypeOptions = [
  { label: 'Tax', value: TaxType.Tax },
  { label: 'Non Tax', value: TaxType.Net },
  { label: 'Other Ptkp', value: TaxType.OtherPtkp },
];

const payrollElementTypeOptions = [
  { label: 'Regular', value: PayrollElementType.Regular },
  { label: 'Irregular', value: PayrollElementType.Irregular },
];

const insentiveTypeOptions = [
  { label: 'None', value: InsentiveType.None },
  { label: 'Standard Cost', value: InsentiveType.StandardCost },
  { label: 'Non Standard Cost', value: InsentiveType.NonStandarCost },
];

const flagPayrollPaymentOptions = [
  { label: 'None', value: FlagPayrollPayment.None },
  { label: 'Payroll', value: FlagPayrollPayment.Payroll },
  { label: 'Non Payroll', value: FlagPayrollPayment.NonPayroll },
  { label: 'Both', value: FlagPayrollPayment.Both },
];

const payrollInformationOptions = [
  { label: 'Value 1', value: PayrollInformation.Value1 },
  { label: 'Value 2', value: PayrollInformation.Value2 },
  { label: 'Value 3', value: PayrollInformation.Value3 },
  { label: 'Value 4', value: PayrollInformation.Value4 },
  { label: 'Value 5', value: PayrollInformation.Value5 },
  { label: 'Value 6', value: PayrollInformation.Value6 },
  { label: 'Value 7', value: PayrollInformation.Value7 },
  { label: 'Value 8', value: PayrollInformation.Value8 },
  { label: 'Value 9', value: PayrollInformation.Value9 },
  { label: 'Value 10', value: PayrollInformation.Value10 },
];

const sptComponentGroupOptions = [
  { label: '1', value: '1' },
  { label: '2', value: '2' },
  { label: '3', value: '3' },
  { label: '4', value: '4' },
  { label: '5', value: '5' },
  { label: '6', value: '6' },
  { label: '7', value: '7' },
  { label: '8', value: '8' },
  { label: '9', value: '9' },
  { label: '10', value: '10' },
  { label: '11', value: '11' },
  { label: '12', value: '12' },
  { label: '13', value: '13' },
  { label: '14', value: '14' },
  { label: '15', value: '15' },
  { label: '16', value: '16' },
  { label: '17', value: '17' },
  { label: '18', value: '18' },
  { label: '19', value: '19' },
  { label: '19', value: '20' },
];
</script>

<style scoped></style>
