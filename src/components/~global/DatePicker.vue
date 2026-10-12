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
          type="date"
          :value="formattedDate"
          :disabled="disabled"
          @input="updateValue"
          @blur="validate"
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
import { useDateFormat } from '@/composables/useDateFormat';

const props = defineProps<{
  label: string;
  modelValue?: string | number | null | Date;
  disabled?: boolean;
  columnClass?: string;
  permission?: string;
  rules?: Array<(val: any) => boolean | string>;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: number | null): void;
}>();

const { hasPermission } = usePermission();
const errorMessage = ref<string>('');

const canAccess = computed(() => hasPermission(props.permission));

const formattedDate = computed(() => {
  return useDateFormat(props.modelValue, 'YYYY-MM-DD');
});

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

function updateValue(event: Event) {
  const target = event.target as HTMLInputElement;
  const dateString = target.value;

  let emitValue: number | null = null;
  if (dateString) {
    emitValue = new Date(dateString).getTime();
  }

  emit('update:modelValue', emitValue);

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
.compact-input:disabled {
  background-color: var(--color-grey-50);
  border-color: #dbdbdb;
  cursor: not-allowed;
  opacity: 1;
}
</style>
