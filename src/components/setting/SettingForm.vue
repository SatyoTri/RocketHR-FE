<template>
  <AppForm id="setting-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <!-- Basic -->
      <CompactField
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <Dropdown
        label="Record Type"
        v-model="form.recordType"
        :options="recordTypeOptions"
        column-class="is-6"
        :disabled="!isEditMode"
        :rules="[required]"
      />

      <!-- Personal -->
      <SettingPersonalForm
        v-if="form.recordType === HASettingRecordType.SETTING_PERSONAL"
        :form="form"
        :is-edit-mode="isEditMode"
      />

      <!-- Payroll -->
      <SettingPayrollForm
        v-if="form.recordType === HASettingRecordType.SETTING_PAYROLL"
        :form="form"
        :is-edit-mode="isEditMode"
      />

      <!-- Mobile -->
      <SettingIntegrationMobileForm
        v-if="
          form.recordType === HASettingRecordType.SETTING_INTEGRATION_MOBILE
        "
        :form="form"
        :is-edit-mode="isEditMode"
      />

      <!-- Global -->
      <SettingGlobalForm
        v-if="form.recordType === HASettingRecordType.SETTING_GLOBAL"
        :form="form"
        :is-edit-mode="isEditMode"
      />
      <SettingSystemInfo v-if="!isEditMode" :form="form" />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import { HASettingRecordType, type HASettingDTO } from './setting';
import Dropdown from '../~global/Dropdown.vue';
import SettingGlobalForm from './formsetting/SettingGlobalForm.vue';
import SettingIntegrationMobileForm from './formsetting/SettingIntegrationMobileForm.vue';
import SettingPayrollForm from './formsetting/SettingPayrollForm.vue';
import SettingPersonalForm from './formsetting/SettingPersonalForm.vue';

const recordTypeOptions = Object.values(HASettingRecordType).map((value) => ({
  label: value,
  value,
}));
defineProps<{
  form: HASettingDTO;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
