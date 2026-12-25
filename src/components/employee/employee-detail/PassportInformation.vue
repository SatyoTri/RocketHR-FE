<template>
  <CollabsibleSection title="Passport Information" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Passport ID"
        v-model="form.passportId"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Passport No"
        v-model="form.passportNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Passport Date"
        v-model="form.passportDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Passport Expiry Date"
        v-model="form.passportExpiryDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from './CollabsibleSection.vue';
import { Employee } from '../Employee';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';

defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

const { required } = useValidation();
</script>

<style scoped>
.border-bottom {
  border-bottom: 1px solid #e5e7eb;
}
</style>
