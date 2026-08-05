<template>
  <div class="columns is-multiline is-variable is-1">
    <CompactField
      label="Name"
      v-model="form.name"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <CompactTextArea
      label="Description"
      v-model="form.description"
      :disabled="!isEditMode"
      column-class="is-6"
    />
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import type { JobFamily } from './job-family';

defineProps<{
  form: JobFamily;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
</script>
