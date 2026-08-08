<template>
  <CollabsibleSection title="Driving Information" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        :ref="setFieldRef"
        label="Sim A No"
        v-model="form.noSimA"
        :disabled="!isEditMode"
        :rules="[requiredValidator]"
        column-class="is-4"
      />
      <CompactField
        :ref="setFieldRef"
        label="Sim A Date"
        v-model="form.simADate"
        :disabled="!isEditMode"
        type="date"
        :rules="[requiredValidator]"
        column-class="is-4"
      />
      <CompactField
        :ref="setFieldRef"
        label="Sim A Expiry Date"
        v-model="form.simAExpiredDate"
        type="date"
        :disabled="!isEditMode"
        :rules="[requiredValidator]"
        column-class="is-4"
      />
      <CompactField
        :ref="setFieldRef"
        label="Sim B No"
        v-model="form.noSimB"
        :disabled="!isEditMode"
        :rules="[requiredValidator]"
        column-class="is-4"
      />
      <CompactField
        :ref="setFieldRef"
        label="Sim B Date"
        v-model="form.simBDate"
        :disabled="!isEditMode"
        type="date"
        :rules="[requiredValidator]"
        column-class="is-4"
      />
      <CompactField
        :ref="setFieldRef"
        label="Sim B Expiry Date"
        v-model="form.simBExpiredDate"
        :disabled="!isEditMode"
        type="date"
        :rules="[requiredValidator]"
        column-class="is-4"
      />
      <CompactField
        :ref="setFieldRef"
        label="Sim C No"
        v-model="form.noSimC"
        :disabled="!isEditMode"
        :rules="[requiredValidator]"
        column-class="is-4"
      />
      <CompactField
        :ref="setFieldRef"
        label="Sim C Date"
        v-model="form.simCDate"
        :disabled="!isEditMode"
        type="date"
        :rules="[requiredValidator]"
        column-class="is-4"
      />
      <CompactField
        :ref="setFieldRef"
        label="Sim C Expiry Date"
        v-model="form.simCExpiredDate"
        :disabled="!isEditMode"
        type="date"
        :rules="[requiredValidator]"
        column-class="is-4"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from './CollabsibleSection.vue';
import { Employee } from '../Employee';
import useValidation from '@/composables/validation';

defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

const { required: requiredValidator } = useValidation();

const fieldRefs = ref<any[]>([]);

const setFieldRef = (el: any) => {
  if (el && !fieldRefs.value.includes(el)) {
    fieldRefs.value.push(el);
  }
};

const validateForm = (): boolean => {
  let isFormValid = true;

  fieldRefs.value.forEach((fieldComponent) => {
    if (fieldComponent && typeof fieldComponent.validate === 'function') {
      const isFieldValid = fieldComponent.validate();
      if (!isFieldValid) {
        isFormValid = false;
      }
    }
  });

  return isFormValid;
};

defineExpose({ validateForm });
</script>

<style scoped>
.border-bottom {
  border-bottom: 1px solid #e5e7eb;
}
</style>
