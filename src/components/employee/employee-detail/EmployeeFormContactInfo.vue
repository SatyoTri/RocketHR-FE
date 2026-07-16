<template>
  <CollabsibleSection title="Informasi Kontak" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Email Pribadi"
        type="email"
        v-model="form.email"
        :disabled="!isEditMode"
        required
        column-class="is-3"
      />

      <CompactField
        label="Email Kantor"
        type="email"
        v-model="form.officeMail"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CompactField
        label="Telepon Rumah"
        v-model="form.phone"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CompactField
        label="Hire Date"
        type="date"
        v-model="form.hireDate"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CompactField
        label="No. Handphone 1"
        v-model="form.mobilePhone1"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />

      <CompactField
        label="No. Handphone 2"
        v-model="form.mobilePhone2"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="No. Handphone 3"
        v-model="form.mobilePhone3"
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

defineProps<{
  form: EmployeeFormState;
  isEditMode: boolean;
}>();
</script>

<style scoped>
.border-bottom {
  border-bottom: 1px solid #e5e7eb;
}
</style>
