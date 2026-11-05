<template>
  <AppForm id="employee-element-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isCreateMode"
        label="Employee Element No"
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
        label="Payroll Period"
        v-model="form.payrollPeriodId"
        url="/api/hcadmin/payroll-periods"
        label-key="name"
        value-key="id"
        placeholder="Type to search payroll period..."
        column-class="is-12"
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
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.packageHeader?.name"
        redirect-route-name="package-header-detail"
      />

      <SingleSelect
        label="Payroll Element"
        v-model="form.payrollElementId"
        url="/api/hcadmin/payroll-elements"
        label-key="name"
        value-key="id"
        placeholder="Type to search payroll element..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.payrollElement?.name"
        redirect-route-name="payroll-element-detail"
      />

      <SingleSelect
        label="Setting"
        v-model="form.settingId"
        url="/api/hcadmin/settings"
        label-key="name"
        value-key="id"
        placeholder="Type to search setting..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.setting?.name"
        redirect-route-name="setting-detail"
      />

      <CompactField
        label="Process Value"
        v-model="form.processValue"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Previous Value"
        v-model="form.previousValue"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <DatePicker
        label="Previous Start Date"
        type="datetime"
        v-model="form.previousStartDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Previous End Date"
        type="datetime"
        v-model="form.previousEndDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Period Date"
        type="datetime"
        v-model="form.periodDate"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <DatePicker
        label="Start Date"
        type="datetime"
        v-model="form.startDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="End Date"
        type="datetime"
        v-model="form.endDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Value Result"
        v-model="form.valueResult"
        :disabled="!isEditMode"
        column-class="is-12"
        numeric-only
      />

      <CompactTextArea
        label="Remark"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactField
        label="Ext ID"
        v-model="form.extId"
        :disabled="!isEditMode"
        column-class="is-12"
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
    label="Employee Element History"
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
import type { EmployeeElement } from './employee-element';
import DatePicker from '@/components/~global/DatePicker.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

defineProps<{
  form: EmployeeElement;
  isEditMode: boolean;
  isCreateMode: boolean;
  isEmploymentLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
