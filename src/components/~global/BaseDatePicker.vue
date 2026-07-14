<template>
  <div class="field">
    <label class="label">
      {{ label }}
    </label>

    <div class="control">
      <input class="input" type="date" v-model="model" :disabled="disabled" />
    </div>
  </div>
</template>

<script setup lang="ts">
const model = defineModel();

defineProps<{
  label: string;

  disabled?: boolean;
}>();
</script>
