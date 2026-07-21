<template>
  <div class="columns is-multiline is-variable is-1">
    <CompactField
      label="Name"
      v-model="form.name"
      :disabled="!isEditMode"
      required
      column-class="is-12"
    />
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import { Role } from './Role';

defineProps<{
  form: Role;
  isEditMode: boolean;
}>();
</script>
