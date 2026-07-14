<template>
  <div class="field">
    <label class="label">
      {{ label }}
    </label>

    <div class="control">
      <input
        class="input"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        v-model="model"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const model = defineModel<string | null>();

withDefaults(
  defineProps<{
    label: string;

    type?: string;

    placeholder?: string;

    disabled?: boolean;

    required?: boolean;
  }>(),
  {
    type: 'text',
  }
);
</script>
