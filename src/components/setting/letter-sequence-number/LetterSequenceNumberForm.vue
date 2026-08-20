<template>
  <AppForm id="letter-sequence-number-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isEditMode"
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-12"
      />

      <CompactField
        label="Letter Type"
        v-model="form.letterType"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-12"
      />
      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      ></SystemInfo>

      <SystemInfo
        v-if="!isEditMode"
        label="Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      ></SystemInfo>
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import AppForm from '@/components/~global/AppForm.vue';
import CompactField from '@/components/~global/CompactField.vue';

import useValidation from '@/composables/validation';
import type { LetterSequenceNumber } from './letter-sequence-number';
import SystemInfo from '@/components/~global/SystemInfo.vue';

defineProps<{
  form: LetterSequenceNumber;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
