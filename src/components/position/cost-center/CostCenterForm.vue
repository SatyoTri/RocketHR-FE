<template>
  <AppForm id="cost-center-form" @submit="$emit('submit')">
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

      <CompactField
        label="Display Order"
        type="number"
        v-model.number="form.displayOrder"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <div class="column is-6" style="display: flex; align-items: center">
        <label class="checkbox has-text-weight-semibold">
          <input
            type="checkbox"
            v-model="form.showOnReport"
            :disabled="!isEditMode"
          />
          Show on Report
        </label>
      </div>
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import type { CostCenter } from './cost-center';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';

const { required } = useValidation();

defineProps<{
  form: CostCenter;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
</script>
