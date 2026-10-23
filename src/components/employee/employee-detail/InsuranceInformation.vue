<template>
  <CollabsibleSection title="Insurance Information" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Fakses Tingkat 1"
        v-model="form.faskesTingkatSatu"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Fakses Dokter Gigi"
        v-model="form.faskesDokterGigi"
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
