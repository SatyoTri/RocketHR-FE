<template>
  <div class="columns is-multiline is-variable is-1">
    <CompactField
      label="Name"
      v-model="form.name"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <CompactField
      label="Record Type"
      v-model="form.recordType"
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
import CompactField from '@/components/~global/CompactField.vue';
import type { JobTitleGroup } from './job-title-group';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';

defineProps<{
  form: JobTitleGroup;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
</script>
