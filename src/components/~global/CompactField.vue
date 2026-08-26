<template>
  <div v-if="canAccess" class="column" :class="columnClass">
    <div class="field compact-field">
      <label class="label compact-label">
        {{ label }}
        <span v-if="isRequiredIndicator" class="has-text-danger">*</span>
      </label>

      <div class="control">
        <input
          class="input compact-input"
          :class="{ 'is-danger': errorMessage }"
          :type="type || 'text'"
          :inputmode="numericOnly ? 'decimal' : undefined"
          :value="displayValue"
          :disabled="disabled"
          @input="updateValue"
          @blur="handleBlur"
        />

        <p v-if="errorMessage" class="help is-danger">
          {{ errorMessage }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, inject, onMounted, onUnmounted } from 'vue';
import { usePermission } from '@/composables/permission';

const props = defineProps<{
  label: string;
  modelValue?: string | number | null;
  type?: string;
  disabled?: boolean;
  columnClass?: string;
  permission?: string;
  rules?: Array<(val: any) => boolean | string>;
  numericOnly?: boolean;
}>();

// const { formatAmount } = useNumber();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
}>();

const { hasPermission } = usePermission();
const errorMessage = ref<string>('');

const canAccess = computed(() => hasPermission(props.permission));

const isRequiredIndicator = computed(() => {
  if (!props.rules || props.rules.length === 0) return false;

  for (const rule of props.rules) {
    const testResult = rule(null);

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

function formatNumber(value: string): string {
  if (!value) return '';

  let normalized = value.replace(',', '.');

  const parts = normalized.split('.');
  const integerPart = parts[0] || '';
  const decimalPart = parts[1];

  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  if (decimalPart !== undefined) {
    return `${formattedInteger},${decimalPart}`;
  }

  return formattedInteger;
}

const displayValue = computed(() => {
  if (!props.numericOnly) {
    return props.modelValue ?? '';
  }

  if (
    props.modelValue === null ||
    props.modelValue === undefined ||
    props.modelValue === ''
  ) {
    return '';
  }

  // if (props.disabled) {
  //   return formatAmount(Number(props.modelValue));
  // }
  return formatNumber(String(props.modelValue));
});

function normalizeNumber(value: string): string {
  if (!value) return '';

  let normalized = value.replace(/\./g, '');

  normalized = normalized.replace(',', '.');

  return normalized;
}

function updateValue(event: Event) {
  const target = event.target as HTMLInputElement;

  if (props.numericOnly) {
    let value = target.value;

    value = value.replace(/[^0-9.,]/g, '');

    const commaIndex = value.indexOf(',');

    if (commaIndex !== -1) {
      const integerPart = value.substring(0, commaIndex);
      let decimalPart = value.substring(commaIndex + 1);

      decimalPart = decimalPart.replace(/,/g, '');

      decimalPart = decimalPart.substring(0, 2);

      value = `${integerPart},${decimalPart}`;
    }

    target.value = value;

    const backendValue = normalizeNumber(value);

    emit('update:modelValue', backendValue);
  } else {
    emit('update:modelValue', target.value);
  }

  if (errorMessage.value) {
    errorMessage.value = '';
  }
}

function handleBlur() {
  validate();
}

const validate = (): boolean => {
  if (!canAccess.value) return true;

  if (props.rules && props.rules.length > 0) {
    for (const rule of props.rules) {
      const result = rule(props.modelValue);

      if (typeof result === 'string') {
        errorMessage.value = result;
        return false;
      }
    }
  }

  errorMessage.value = '';
  return true;
};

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

.compact-input.is-danger {
  border-color: #f14668;
}
</style>
