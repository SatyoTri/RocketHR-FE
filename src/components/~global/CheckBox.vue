<template>
  <div v-if="canAccess" class="column" :class="columnClass">
    <div class="field compact-field">
      <label class="label compact-label">
        {{ label }}
        <span v-if="isRequiredIndicator" class="has-text-danger">*</span>
      </label>

      <div class="control checkbox-control">
        <input
          type="checkbox"
          class="compact-checkbox-input"
          :class="{ 'is-danger': errorMessage }"
          :checked="modelValue"
          :disabled="disabled"
          @change="updateValue"
          @blur="validate"
        />
      </div>

      <p v-if="errorMessage" class="help is-danger">
        {{ errorMessage }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, inject, onMounted, onUnmounted } from 'vue';
import { usePermission } from '@/composables/permission';

const props = defineProps<{
  label: string;
  modelValue?: boolean;
  disabled?: boolean;
  columnClass?: string;
  permission?: string;
  rules?: Array<(val: any) => boolean | string>;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
}>();

const { hasPermission } = usePermission();
const errorMessage = ref<string>('');

const canAccess = computed(() => hasPermission(props.permission));

const isRequiredIndicator = computed(() => {
  if (!props.rules || props.rules.length === 0) return false;

  for (const rule of props.rules) {
    const testResult = rule(false);
    if (typeof testResult === 'string') {
      return true;
    }
  }
  return false;
});

const formContext = inject<{
  registerField: (fn: () => boolean) => void;
  unregisterField: (fn: () => boolean) => void;
} | null>('formContext', null);

const validate = (): boolean => {
  if (!canAccess.value) return true;

  if (props.rules && props.rules.length > 0) {
    for (const rule of props.rules) {
      const result = rule(props.modelValue || false);
      if (typeof result === 'string') {
        errorMessage.value = result;
        return false;
      }
    }
  }

  errorMessage.value = '';
  return true;
};

function updateValue(event: Event) {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.checked);

  if (errorMessage.value) {
    errorMessage.value = '';
  }
}

onMounted(() => {
  if (formContext) {
    formContext.registerField(validate);
  }
});

onUnmounted(() => {
  if (formContext) {
    formContext.unregisterField(validate);
  }
});

defineExpose({ validate });
</script>

<style scoped>
.compact-field {
  margin-bottom: 0.4rem;
}

.compact-label {
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary-900);
  margin-bottom: 0.25rem;
  display: block;
}

.checkbox-control {
  height: 32px;
  display: flex;
  align-items: center;
}

.compact-checkbox-input {
  width: 18px;
  height: 18px;
  margin: 0;
  cursor: pointer;
}

.compact-checkbox-input:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.compact-checkbox-input.is-danger {
  outline: 1px solid var(--color-red-500);
  outline-offset: 1px;
}
</style>
