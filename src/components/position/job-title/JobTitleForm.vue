<template>
  <div class="columns is-multiline is-variable is-1">
    <CompactField
      label="Name"
      v-model="form.name"
      :disabled="!isEditMode"
      required
      column-class="is-12"
    />

    <CompactField
      label="Start Date"
      v-model="form.startDate"
      :disabled="!isEditMode"
      type="date"
      required
      column-class="is-6"
    />

    <CompactField
      label="End Date"
      v-model="form.endDate"
      type="date"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <CompactTextArea
      label="Description"
      v-model="form.description"
      :disabled="!isEditMode"
      column-class="is-12"
    />
  </div>
</template>

<script setup lang="ts">
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import type { JobTitleDto } from './JobTitle';
import CompactField from '@/components/~global/CompactField.vue';

defineProps<{
  form: JobTitleDto;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
</script>

<style scoped></style>
