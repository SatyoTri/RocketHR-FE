<template>
  <CollabsibleSection title="Contact Information" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Personal Email"
        type="email"
        v-model="form.email"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Home Phone"
        v-model="form.phone"
        :disabled="!isEditMode"
        column-class="is-4"
        type="number"
      />

      <CompactField
        label="Phone Ext"
        v-model="form.phoneExt"
        :disabled="!isEditMode"
        column-class="is-4"
        type="number"
      />

      <CompactField
        label="Mobile Phone "
        v-model="form.mobilePhone"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-4"
        type="number"
      />

      <CompactField
        label="Mobile Phone 2"
        v-model="form.mobilePhone2"
        :disabled="!isEditMode"
        column-class="is-4"
        type="number"
      />

      <CompactField
        label="Mobile Phone 3"
        v-model="form.mobilePhone3"
        :disabled="!isEditMode"
        column-class="is-4"
        type="number"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import { ref } from 'vue';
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
