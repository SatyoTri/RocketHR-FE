<template>
  <div class="field">
    <label class="label">
      {{ label }}
    </label>

    <div class="control">
      <div class="select is-fullwidth">
        <select v-model="model" :disabled="disabled">
          <option
            v-for="option in options"
            :key="option.value"
            :value="option.value"
          >
            {{ option.label }}
          </option>
        </select>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const model = defineModel();

defineProps<{
  label: string;

  options: {
    label: string;
    value: any;
  }[];

  disabled?: boolean;
}>();
</script>
