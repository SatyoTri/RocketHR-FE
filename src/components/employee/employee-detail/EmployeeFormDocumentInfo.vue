<template>
  <CollabsibleSection
    title="Documents & Legal Information"
    :default-open="true"
  >
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Family Card Number"
        v-model="form.familyCardNo"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Tax Identification Number (NPWP)"
        v-model="form.npwpNo"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="NIRC Number (BPJS Employment)"
        v-model="form.nircNo"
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

const props = defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();
</script>
