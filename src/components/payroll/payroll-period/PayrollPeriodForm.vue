<template>
  <AppForm id="payroll-period-form" @submit="$emit('submit')">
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

      <DatePicker
        label="Period Date"
        v-model="form.periodDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <ToggleButton
        label="Calculate Tax?"
        v-model="form.isCalculateTax"
        :disabled="!isEditMode"
        column-class="is-6"
        label-key="label"
        value-key="value"
      />

      <DatePicker
        label="Salary Start Date"
        v-model="form.salaryStartDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Salary End Date"
        v-model="form.salaryEndDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <ToggleButton
        label="Salary End Month?"
        v-model="form.salaryEndMonth"
        :disabled="!isEditMode"
        column-class="is-6"
        label-key="label"
        value-key="value"
      />

      <div class="column is-6"></div>

      <DatePicker
        label="Attendance Start Date"
        v-model="form.attendanceStartDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Attendance End Date"
        v-model="form.attendanceEndDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <ToggleButton
        label="Attendance End Month?"
        v-model="form.attendanceEndMonth"
        :disabled="!isEditMode"
        column-class="is-6"
        label-key="label"
        value-key="value"
      />

      <div class="column is-6"></div>

      <DatePicker
        label="Overtime Start Date"
        v-model="form.overtimeStartDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Overtime End Date"
        v-model="form.overtimeEndDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <ToggleButton
        label="Overtime End Month?"
        v-model="form.overtimeEndMonth"
        :disabled="!isEditMode"
        column-class="is-6"
        label-key="label"
        value-key="value"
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

import useValidation from '@/composables/validation';
import type { PayrollPeriod } from './payroll-period';
import ToggleButton from '@/components/~global/ToggleButton.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';

const props = defineProps<{
  form: PayrollPeriod;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
