<template>
  <AppForm id="employee-payroll-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isCreateMode"
        label="Employee Payroll No"
        v-model="form.name"
        :disabled="true"
        column-class="is-12"
      />

      <SingleSelect
        label="Employment"
        v-model="form.employmentId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search employment..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode || isEmploymentLocked"
        :initial-label="form.employment?.name"
        redirect-route-name="employment-detail"
        :rules="[required]"
      />

      <SingleSelect
        label="Bank Name"
        v-model="form.bankId"
        url="/api/hcadmin/banks"
        label-key="name"
        value-key="id"
        placeholder="Type to search bank..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.bank?.name"
        redirect-route-name="bank-detail"
        :rules="[required]"
      />

      <CompactField
        label="Bank Branch"
        v-model="form.bankBranch"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <SingleSelect
        label="Bank City"
        v-model="form.bankCity"
        url="/api/hcadmin/cities"
        label-key="name"
        value-key="name"
        placeholder="Select city..."
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.bankCity"
        column-class="is-4"
      />

      <CompactField
        label="Bank Location"
        v-model="form.bankLocation"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactTextArea
        label="Bank Address"
        v-model="form.bankAddress"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactField
        label="Bank Account"
        v-model="form.bankAccount"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
      />

      <Dropdown
        label="Bank Transfer Type"
        v-model="form.bankTransferType"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
        :options="bankTransferTypeOptions"
      />

      <CompactField
        label="Account Name"
        v-model="form.accountName"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <Dropdown
        label="Tax Type"
        v-model="form.taxType"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
        :options="taxTypeOptions"
      />

      <Dropdown
        label="Tax Status"
        v-model="form.taxStatus"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
        :options="taxStatusOptions"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="NPWP"
        :model-value="form.employment?.employee?.npwpNo"
        :disabled="true"
        column-class="is-12"
      />

      <DatePicker
        label="Start Date"
        type="date"
        v-model="form.startDate"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <DatePicker
        label="End Date"
        type="date"
        v-model="form.endDate"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactField
        label="Previous Period"
        v-model="form.previousPeriod"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Previous Net Income"
        v-model="form.previousNetIncome"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Previous Tax"
        v-model="form.previousTax"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Previous Tax Penalty"
        v-model="form.previousTaxPenalty"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Previous Other PTKP"
        v-model="form.previousOtherPtkp"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Previous PTKP"
        v-model="form.previousPtkp"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Previous BJBT"
        v-model="form.previousBjbt"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Flag KPP Mutation"
        v-model="form.flagKppMutation"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <!-- System Info -->
      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="employment"
    label="Employee Payroll History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import {
  bankTransferType,
  TaxStatus,
  TaxType,
  type EmployeePayroll,
} from './employee-payroll';
import DatePicker from '@/components/~global/DatePicker.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

defineProps<{
  form: EmployeePayroll;
  isEditMode: boolean;
  isCreateMode: boolean;
  isEmploymentLocked?: boolean;
}>();

defineEmits(['submit']);

const bankTransferTypeOptions = Object.values(bankTransferType).map(
  (value) => ({
    label: value,
    value,
  })
);

const taxTypeOptions = Object.values(TaxType).map((value) => ({
  label: value,
  value,
}));

const taxStatusOptions = Object.values(TaxStatus).map((value) => ({
  label: value,
  value,
}));

const { required } = useValidation();
</script>
