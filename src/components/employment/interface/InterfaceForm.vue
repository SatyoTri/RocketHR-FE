<template>
  <AppForm id="interface-form" @submit="$emit('submit')">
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
        placeholder="Type to Payroll Name..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.payrollPeriod?.name"
        redirect-route-name="payroll-period-detail"
      />

      <CompactField
        label="Total Work Month"
        v-model="form.totalWorkMonth"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <SingleSelect
        label="Package Name"
        v-model="form.packageHeaderId"
        url="/api/hcadmin/package-headers"
        label-key="name"
        value-key="id"
        placeholder="Type to Package Name..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.packageHeader?.name"
        redirect-route-name="payroll-package-header-detail"
      />

      <CompactField
        label="Total Work Month Before"
        v-model="form.totalWorkMonthBefore"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <DatePicker
        label="Payment Start Date"
        type="date"
        v-model="form.paymentStartDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Total No Work Attend"
        v-model="form.totalNoWorkAttend"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />
      <DatePicker
        label="Start Date"
        type="date"
        v-model="form.startDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Total No Work Attend Before"
        v-model="form.totalNoWorkAttendBefore"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />
      <DatePicker
        label="End Date"
        type="date"
        v-model="form.endDate"
        :disabled="!isEditMode"
        column-class="is-6"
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
        v-if="!isCreateMode && !isEditMode"
        label="Actual Work Attend"
        v-model="form.actualWorkAttend"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Overtime In Index"
        v-model="form.overtimeInIndex"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Meal Overtime"
        v-model="form.totalOvertimeMeal"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <!-- Row 2 -->
      <CompactField
        label="Overtime Out Index"
        v-model="form.overtimeOutIndex"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />
      <CompactField
        label="Meal Overtime (Adjustment)"
        v-model="form.mealOvertimeAdjustment"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <!-- Row 3 -->
      <CompactField
        label="Overtime Index (Adjustment)"
        v-model="form.overtimeIndexAdjustment"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Total Overtime Index"
        v-model="form.totalOvertimeIndex"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        v-if="!isCreateMode && !isEditMode"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Last Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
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
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { InterfaceDTO } from './interface';
import DatePicker from '@/components/~global/DatePicker.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

defineProps<{
  form: InterfaceDTO;
  isEditMode: boolean;
  isCreateMode: boolean;
  isEmploymentLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
