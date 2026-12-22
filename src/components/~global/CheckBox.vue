<template>
  <div v-if="canAccess" :class="resolvedColumnClass">
    <div class="mb-1.5">
      <label class="mb-1.5 block text-xs font-semibold text-ink-primary">
        {{ label }}
        <span v-if="isRequiredIndicator" class="ml-0.5 text-semantic-danger">*</span>
      </label>

      <div class="flex h-9 items-center">
        <input
          type="checkbox"
          class="h-4.5 w-4.5 cursor-pointer rounded border-border-strong accent-brand-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring/40 disabled:cursor-not-allowed disabled:opacity-60"
          :class="{ 'ring-2 ring-semantic-danger/40': errorMessage }"
          :checked="modelValue"
          :disabled="disabled"
          @change="updateValue"
          @blur="validate"
        />
      </div>

      <p
        v-if="errorMessage"
        class="mt-1 text-xs font-medium text-semantic-danger"
      >
        {{ errorMessage }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, inject, onMounted, onUnmounted } from 'vue';
import { usePermission } from '@/composables/permission';
import { resolveFieldColumnClass } from '@/utils/gridColumn';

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
const resolvedColumnClass = computed(() =>
  resolveFieldColumnClass(props.columnClass)
);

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
