<template>
  <CollabsibleSection title="  Dokumen & Legalitas" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="No. Kartu Keluarga (KK)"
        v-model="form.familyCardNo"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="No. NPWP"
        v-model="form.npwpNo"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="No. NIRC (BPJS/Ketenagakerjaan)"
        v-model="form.nircNo"
        :disabled="!isEditMode"
        column-class="is-4"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import type { EmployeeFormState } from '../EmployeeFormTypes';
import CollabsibleSection from './CollabsibleSection.vue';

const props = defineProps<{
  form: EmployeeFormState;
  isEditMode: boolean;
}>();
</script>
