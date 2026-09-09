<template>
  <AppForm id="tax-percentage-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isCreateMode"
        label="Name"
        v-model="form.name"
        :disabled="true"
        column-class="is-6"
      />

      <CompactField
        label="Tax Year"
        v-model="form.taxYear"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Tax Article"
        v-model="form.taxArticle"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Tax Sequent No"
        v-model="form.taxSequentNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Percentage (%)"
        type="number"
        v-model="form.percentage"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Lower Limit Value"
        type="number"
        v-model="form.lowerLimitValue"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Upper Limit Value"
        type="number"
        v-model="form.upperLimitValue"
        :disabled="!isEditMode"
        column-class="is-4"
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
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { TaxPercentage } from './tax-percentage';

defineProps<{
  form: TaxPercentage;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
