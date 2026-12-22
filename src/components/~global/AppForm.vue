<template>
  <form :id="id" @submit.prevent="handleSubmit" class="w-full">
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
<style scoped></style>
