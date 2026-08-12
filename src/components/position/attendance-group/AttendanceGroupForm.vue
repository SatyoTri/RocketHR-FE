<template>
  <AppForm id="attendance-group-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="Description"
        v-model="form.description"
        :disabled="!isEditMode"
        column-class="is-6"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import type { AttendanceGroup } from './attendance-group';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';

const { required } = useValidation();

defineProps<{
  form: AttendanceGroup;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
</script>
