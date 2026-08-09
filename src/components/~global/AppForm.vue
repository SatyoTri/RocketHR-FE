<!-- AppForm.vue -->
<template>
  <form :id="id" @submit.prevent="handleSubmit">
    <slot></slot>
  </form>
</template>

<script setup lang="ts">
import { provide, ref } from 'vue';

defineProps<{ id?: string }>();
const emit = defineEmits(['submit']);

const validateFunctions = ref<Set<() => boolean>>(new Set());

const registerField = (fn: () => boolean) => validateFunctions.value.add(fn);
const unregisterField = (fn: () => boolean) =>
  validateFunctions.value.delete(fn);
provide('formContext', { registerField, unregisterField });

const handleSubmit = () => {
  console.log(
    'Jumlah field yang terdaftar untuk validasi:',
    validateFunctions.value.size
  );

  let isFormValid = true;
  validateFunctions.value.forEach((validateFn) => {
    const res = validateFn();
    if (!res) {
      isFormValid = false;
    }
  });

  if (isFormValid) {
    emit('submit');
  }
};
</script>
