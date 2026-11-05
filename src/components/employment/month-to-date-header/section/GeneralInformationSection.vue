<template>
  <div class="column is-12">
    <CollabsibleSection
      title="Employee Element Header Detail"
      :default-open="true"
    >
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          v-if="!isCreateMode"
          label="No"
          v-model="form.name"
          :disabled="true"
          column-class="is-6"
        />

        <SingleSelect
          label="Employment"
          v-model="form.employmentId"
          url="/api/hcadmin/employments"
          label-key="name"
          value-key="id"
          placeholder="Type to search employment..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isEmploymentLocked"
          :initial-label="form.employment?.name"
          redirect-route-name="employment-detail"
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

        <SingleSelect
          label="Payroll Name"
          v-model="form.payrollPeriodId"
          url="/api/hcadmin/payroll-periods"
          label-key="name"
          value-key="id"
          placeholder="Type to search payroll period..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.payrollPeriod?.name"
          redirect-route-name="payroll-period-detail"
          :rules="[required]"
        />

        <SingleSelect
          label="Package Header"
          v-model="form.packageHeaderId"
          url="/api/hcadmin/package-headers"
          label-key="name"
          value-key="id"
          placeholder="Type to search package header..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.packageHeader?.name"
          redirect-route-name="package-header-detail"
        />

        <Dropdown
          label="Employee Status"
          v-model="form.employeeStatus"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="employeeStatusOptions"
        />

        <Dropdown
          label="Marital Status"
          v-model="form.maritalStatus"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="maritalStatusOptions"
        />

        <CompactField
          label="Period Date In Month"
          v-model="form.periodDateInMonth"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <Dropdown
          label="Tax Status"
          v-model="form.taxStatus"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="taxStatusOptions"
        />

        <Dropdown
          label="Tax Type"
          v-model="form.taxType"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="taxTypeOptions"
        />

        <DatePicker
          label="Period Date"
          type="datetime"
          v-model="form.periodDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="Payment Start Date"
          type="date"
          v-model="form.paymentStartDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CheckBox
          label="Terminate Process"
          v-model="form.terminateProcess"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Jumlah Ph. Bruto SPT"
          v-model="form.phBrutoSpt"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactTextArea
          label="Remark"
          v-model="form.remark"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import CheckBox from '@/components/~global/CheckBox.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

import useValidation from '@/composables/validation';
import type { MonthToDateHeader } from '../month-to-date-header';
import { AssignmentEmployeeStatus } from '../../assignment/assignment';
import Dropdown from '@/components/~global/Dropdown.vue';
import { MaritalStatus } from '@/components/payroll/element-value-code/element-value-code';
import { TaxStatus, TaxType } from '../../employee-payroll/employee-payroll';

defineProps<{
  form: MonthToDateHeader;
  isEditMode: boolean;
  isCreateMode: boolean;
  isEmploymentLocked?: boolean;
}>();

const { required } = useValidation();

const employeeStatusOptions = Object.values(AssignmentEmployeeStatus).map(
  (value) => ({
    label: value,
    value,
  })
);

const maritalStatusOptions = Object.values(MaritalStatus).map((value) => ({
  label: value,
  value,
}));

const taxStatusOptions = Object.values(TaxStatus).map((value) => ({
  label: value,
  value,
}));

const taxTypeOptions = Object.values(TaxType).map((value) => ({
  label: value,
  value,
}));
</script>
