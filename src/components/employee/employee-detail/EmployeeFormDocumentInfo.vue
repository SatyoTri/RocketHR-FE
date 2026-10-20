<template>
  <CollabsibleSection title="Identification Information" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="No NIK"
        v-model="form.nircNo"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
      />
      <DatePicker
        label="NIK Date"
        v-model="form.nircDate"
        :disabled="!isEditMode"
        column-class="is-4"
      />
      <CompactField
        label="NPWP"
        v-model="form.npwpNo"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
      />
      <CompactField
        label="No KK"
        v-model="form.familyCardNo"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
      />
      <CompactField
        label="BPJS Tenaga Kerja"
        v-model="form.bpjsTkNo"
        :disabled="!isEditMode"
        column-class="is-4"
      />
      <CompactField
        label="BPJS Kesehatan"
        v-model="form.bpjsKesehatanNo"
        :disabled="!isEditMode"
        column-class="is-4"
      />
      <CompactField
        label="No DPLK Mandiri"
        v-model="form.dplkMandiriNo"
        :disabled="!isEditMode"
        column-class="is-4"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from './CollabsibleSection.vue';
import { Employee } from '../Employee';
import DatePicker from '@/components/~global/DatePicker.vue';
import useValidation from '@/composables/validation.js';

const { required } = useValidation();
const props = defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();
</script>
