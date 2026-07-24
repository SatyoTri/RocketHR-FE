<template>
  <!-- Menambahkan v-if="canAccess" pada elemen root -->
  <div v-if="canAccess" class="column" :class="columnClass">
    <div class="field compact-field">
      <label class="label compact-label">
        {{ label }}
        <span v-if="required" class="has-text-danger">*</span>
      </label>

      <div class="control">
        <input
          class="input compact-input"
          :type="type"
          :value="modelValue"
          :disabled="disabled"
          :required="required"
          @input="updateValue"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePermission } from '@/composables/permission';

const props = defineProps<{
  label: string;
  modelValue?: string | number | null;
  type?: string;
  disabled?: boolean;
  required?: boolean;
  columnClass?: string;
  permission?: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

const { hasPermission } = usePermission();

const canAccess = computed(() => hasPermission(props.permission));

function updateValue(event: Event) {
  const target = event.target as HTMLInputElement;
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

.compact-input {
  height: 32px;
  min-height: 32px;
  font-size: 0.8rem;
  padding: 0 0.65rem;
  border-radius: 4px;
}

.compact-input:focus {
  border-color: #0176d3;
  box-shadow: 0 0 0 1px #0176d3;
}
</style>
