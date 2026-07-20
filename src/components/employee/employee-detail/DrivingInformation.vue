<template>
  <CollabsibleSection title="Driving Information" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Sim A No"
        v-model="form.noSimA"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />
      <CompactField
        label="Sim A Date"
        v-model="form.simADate"
        :disabled="!isEditMode"
        type="date"
        required
        column-class="is-4"
      />
      <CompactField
        label="Sim A Expiry Date"
        v-model="form.simAExpiredDate"
        type="date"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />
      <CompactField
        label="Sim B No"
        v-model="form.noSimB"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />
      <CompactField
        label="Sim B Date"
        v-model="form.simBDate"
        :disabled="!isEditMode"
        type="date"
        required
        column-class="is-4"
      />
      <CompactField
        label="Sim B Expiry Date"
        v-model="form.simBExpiredDate"
        :disabled="!isEditMode"
        type="date"
        required
        column-class="is-4"
      />
      <CompactField
        label="Sim C No"
        v-model="form.noSimC"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />
      <CompactField
        label="Sim C Date"
        v-model="form.simCDate"
        :disabled="!isEditMode"
        type="date"
        required
        column-class="is-4"
      />
      <CompactField
        label="Sim C Expiry Date"
        v-model="form.simCExpiredDate"
        :disabled="!isEditMode"
        type="date"
        required
        column-class="is-4"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from './CollabsibleSection.vue';
import { Employee } from '../Employee';

defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();
</script>

<style scoped>
.border-bottom {
  border-bottom: 1px solid #e5e7eb;
}
</style>
