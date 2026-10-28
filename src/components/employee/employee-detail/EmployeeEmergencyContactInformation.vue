<template>
  <CollabsibleSection
    title="Emergency Contact Information"
    :default-open="true"
  >
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Emergency Contact Name"
        v-model="form.emergencyContactName"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
      />
      <CompactField
        label="Emergency Contact Phone"
        v-model="form.emergencyContactPhone"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
        type="number"
      />
      <CompactField
        label="Emergency Contact Relationship"
        v-model="form.emergencyContactRelationship"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
      />
      <CompactTextArea
        label="Emergency Contact Address"
        v-model="form.emergencyContactAddress"
        :disabled="!isEditMode"
        column-class="is-12"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from './CollabsibleSection.vue';
import { Employee } from '../Employee';
import { computed } from 'vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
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
