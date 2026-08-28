<template>
  <AppForm id="payment-package-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isCreateMode"
        label="Name"
        v-model="form.name"
        :disabled="true"
        column-class="is-12"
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
        :rules="[required]"
      />

      <SingleSelect
        label="Payroll Period"
        v-model="form.payrollPeriodId"
        url="/api/hcadmin/payroll-periods"
        label-key="name"
        value-key="id"
        placeholder="Type to search payroll period..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        redirect-route-name="payroll-period-detail"
        :initial-label="form.payrollPeriod?.name"
        :rules="[required]"
      />

      <Dropdown
        label="Is After Payroll"
        v-model="form.isAfterPayroll"
        :disabled="!isEditMode"
        column-class="is-12"
        :options="isAfterPayrollOptions"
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
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import { IsAfterPayrollType, PaymentPackage } from './payment-package';
import Dropdown from '@/components/~global/Dropdown.vue';

defineProps<{
  form: PaymentPackage;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const isAfterPayrollOptions = Object.values(IsAfterPayrollType).map(
  (value) => ({
    label: value,
    value,
  })
);
</script>
