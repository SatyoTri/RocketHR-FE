<template>
  <div class="column" :class="columnClass">
    <div class="field compact-field">
      <label class="label compact-label">
        {{ label }}
        <span v-if="required" class="has-text-danger">*</span>
      </label>

      <div class="control">
        <textarea
          class="textarea compact-textarea"
          :value="modelValue"
          :rows="rows"
          :disabled="disabled"
          :required="required"
          @input="updateValue"
        ></textarea>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string;
  modelValue?: string | null;
  disabled?: boolean;
  required?: boolean;
  rows?: number;
  columnClass?: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

function updateValue(event: Event) {
  const target = event.target as HTMLTextAreaElement;
  emit('update:modelValue', target.value);
}
</script>

<style scoped>
.compact-field {
  margin-bottom: 0.4rem;
}

.compact-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: #000000;
  margin-bottom: 0.25rem;
}

.compact-textarea {
  min-height: 80px;
  font-size: 0.8rem;
  padding: 0.5rem 0.65rem;
  border-radius: 4px;
  resize: vertical;
}

.compact-textarea:focus {
  border-color: #0176d3;
  box-shadow: 0 0 0 1px #0176d3;
}
</style>
