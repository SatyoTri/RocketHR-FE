<template>
  <CollabsibleSection title="Office Information" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Office Email"
        v-model="form.officeMail"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
      />
      <DatePicker
        label="Hire Date"
        type="date"
        v-model="form.hireDate"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
      />
      <CompactField
        label="Pension Date"
        :model-value="calculatedPensionDate"
        :disabled="true"
        column-class="is-4"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from './CollabsibleSection.vue';
import { Employee } from '../Employee';
import { computed } from 'vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import useValidation from '@/composables/validation.js';

const { required } = useValidation();

const props = defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

const calculatedPensionDate = computed(() => {
  if (!props.form.birthDate) return '';

  const birthDate = new Date(props.form.birthDate);

  if (isNaN(birthDate.getTime())) return '';

  const pensionDate = new Date(birthDate);
  pensionDate.setFullYear(birthDate.getFullYear() + 55);

  return pensionDate.toISOString().split('T')[0];
});
</script>

<style scoped>
.border-bottom {
  border-bottom: 1px solid #e5e7eb;
}
</style>
