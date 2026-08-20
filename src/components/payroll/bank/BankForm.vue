<template>
  <AppForm id="bank-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Bank Code"
        v-model="form.shortCode"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="Full Name"
        v-model="form.fullName"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactTextArea
        label="Description"
        v-model="form.description"
        :disabled="!isEditMode"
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
import CompactTextArea from '@/components/~global/CompactTextArea.vue';

import useValidation from '@/composables/validation';
import type { Bank } from './bank';
import SystemInfo from '@/components/~global/SystemInfo.vue';

defineProps<{
  form: Bank;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
