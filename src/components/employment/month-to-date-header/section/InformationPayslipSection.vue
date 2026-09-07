<template>
  <div class="column is-12">
    <CollabsibleSection title="Information Payslip" :default-open="false">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Total Allowance (Report)"
          v-model="form.totalAllowanceReport"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Total Allowance (Payslip)"
          v-model="form.totalAllowancePayslip"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Total Deduction (Report)"
          v-model="form.totalDeductionReport"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Total Deduction (Payslip)"
          v-model="form.totalDeductionPayslip"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Take Home Pay (Report)"
          v-model="form.takeHomePayReport"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Take Home Pay (Payslip)"
          v-model="form.takeHomePayPayslip"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Total Allowance"
          v-model="form.totalAllowance"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Take Home Pay"
          v-model="form.takeHomePay"
          :disabled="!isEditMode"
          column-class="is-6"
          permission="employment.month-to-date-header.take-home-pay-field"
          numeric-only
        />
      </div>
    </CollabsibleSection>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import type { MonthToDateHeader } from '../month-to-date-header';

defineProps<{
  form: MonthToDateHeader;
  isEditMode: boolean;
}>();
</script>
