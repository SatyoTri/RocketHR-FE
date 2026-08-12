<template>
  <AppForm id="position-group-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="Code"
        v-model="form.code"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import type { PositionGroup } from './position-group';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';

const { required } = useValidation();

defineProps<{
  form: PositionGroup;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
</script>
