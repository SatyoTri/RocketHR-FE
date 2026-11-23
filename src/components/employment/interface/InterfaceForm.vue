<template>
  <AppForm id="interface-form" @submit="$emit('submit')">
    <!-- Employment & Payroll -->
    <CollabsibleSection title="Employment & Payroll" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Employee No."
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
        />

        <SingleSelect
          label="Payroll Name"
          v-model="form.payrollPeriodId"
          url="/api/hcadmin/payroll-periods"
          label-key="name"
          value-key="id"
          placeholder="Type to search payroll name..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.payrollPeriod?.name"
          redirect-route-name="payroll-period-detail"
        />

        <SingleSelect
          label="Package Name"
          v-model="form.packageHeaderId"
          url="/api/hcadmin/package-headers"
          label-key="name"
          value-key="id"
          placeholder="Type to search package name..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.packageHeader?.name"
          redirect-route-name="payroll-package-header-detail"
        />

        <DatePicker
          label="Payment Start Date"
          v-model="form.paymentStartDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- Work Attendance -->
    <CollabsibleSection
      title="Work Attendance Information"
      :default-open="true"
    >
      <div class="columns is-multiline is-variable is-1">
        <DatePicker
          label="Start Date"
          type="date"
          v-model="form.startDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="End Date"
          type="date"
          v-model="form.endDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Total Work Month"
          v-model="form.totalWorkMonth"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total Work Month Before"
          v-model="form.totalWorkMonthBefore"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total No Work Attend"
          v-model="form.totalNoWorkAttend"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Total No Work Attend Before"
          v-model="form.totalNoWorkAttendBefore"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Work Attend (Adjustment)"
          v-model="form.actualWorkAttendBefore"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          v-if="!isCreateMode"
          label="Actual Work Attend"
          :model-value="actualWorkAttend"
          :disabled="true"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- Overtime -->
    <CollabsibleSection title="Overtime Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Overtime In Index"
          v-model="form.overtimeInIndex"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Overtime Out Index"
          v-model="form.indexValueTotal"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Overtime Index (Adjustment)"
          v-model="form.overtimeIndexAdjustment"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          v-if="!isCreateMode"
          label="Total Overtime Index"
          :model-value="totalOvertimeIndex"
          :disabled="true"
          column-class="is-6"
          numeric-only
          :decimal-places="2"
        />

        <CompactField
          label="Meal Overtime"
          v-model="form.totalOvertimeMeal"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="Meal Overtime (Adjustment)"
          v-model="form.mealOvertimeAdjustment"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />
      </div>
    </CollabsibleSection>

    <!-- System Information -->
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
          label="Last Modified By"
          :name="form.modifiedBy"
          :date="form.modifiedDate"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>
  </AppForm>

  <HistoryTable
    v-if="!isEditMode && form.id"
    type="employment"
    label="Interface History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { InterfaceDTO } from './interface';
import DatePicker from '@/components/~global/DatePicker.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

const props = defineProps<{
  form: InterfaceDTO;
  isEditMode: boolean;
  isCreateMode: boolean;
  isEmploymentLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const toNumber = (value: number | string | null | undefined): number => {
  const result = Number(value ?? 0);
  return Number.isFinite(result) ? result : 0;
};

const actualWorkAttend = computed(() => {
  const form = props.form;

  const totalWorkMonth = toNumber(form.totalWorkMonth);
  const totalNoWorkAttendBefore = toNumber(form.totalNoWorkAttendBefore);
  const totalNoWorkAttend = toNumber(form.totalNoWorkAttend);

  const paymentDate = form.paymentStartDate;
  const terminationDate = form.employment?.terminationDate;

  let isSameMonthAndYear = false;

  if (paymentDate && terminationDate) {
    const payment = new Date(paymentDate);
    const termination = new Date(terminationDate);

    if (
      !Number.isNaN(payment.getTime()) &&
      !Number.isNaN(termination.getTime())
    ) {
      isSameMonthAndYear =
        payment.getMonth() === termination.getMonth() &&
        payment.getFullYear() === termination.getFullYear();
    }
  }

  if (isSameMonthAndYear) {
    return Math.max(
      totalWorkMonth - (totalNoWorkAttendBefore + totalNoWorkAttend),
      0
    );
  }

  return Math.max(totalWorkMonth - totalNoWorkAttendBefore, 0);
});

const totalOvertimeIndex = computed(() => {
  return (
    toNumber(props.form.overtimeInIndex) +
    toNumber(props.form.indexValueTotal) +
    toNumber(props.form.overtimeIndexAdjustment)
  );
});
</script>
