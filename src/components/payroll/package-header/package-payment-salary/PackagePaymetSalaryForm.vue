<template>
  <AppForm id="package-payment-salary-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isCreateMode"
        label="Name"
        v-model="form.name"
        :disabled="true"
        column-class="is-12"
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
        :disabled="!isEditMode || isFormPackageHeaderId"
        :initial-label="form.packageHeader?.name"
        redirect-route-name="package-header-detail"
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
      />

      <DatePicker
        label="Period"
        v-model="form.period"
        :disabled="!isEditMode"
        column-class="is-6"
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
        redirect-route-name="company-detail"
        :initial-label="form.company?.name"
      />

      <CompactField
        label="Number of Employees"
        v-model="form.numberEmployee"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Payment Amount"
        v-model="form.paymentAmount"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="2"
      />

      <CompactField
        label="Letter No"
        v-model="form.letterNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Description"
        v-model="form.description"
        :disabled="!isEditMode"
        column-class="is-6"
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
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { PackagePaymentSalary } from './package-payment-salary';
import { useRoute } from 'vue-router';
import { computed } from 'vue';

const props = defineProps<{
  form: PackagePaymentSalary;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

const route = useRoute();

const isFormPackageHeaderId = computed(() => {
  return !!route.query.packageHeaderId;
});

defineEmits(['submit']);

const { required } = useValidation();
</script>
