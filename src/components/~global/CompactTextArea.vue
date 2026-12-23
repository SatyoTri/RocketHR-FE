<template>
  <div :class="resolvedColumnClass">
    <div class="mb-1.5">
      <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
        {{ label }}
        <span v-if="isRequiredIndicator" class="ml-0.5 text-semantic-danger">*</span>
      </label>

      <div>
        <textarea
          class="min-h-[84px] w-full resize-y rounded-lg border bg-surface px-3 py-2 text-sm font-medium text-ink-primary placeholder:text-ink-subtle transition-colors duration-150 focus:outline-none disabled:cursor-default disabled:border-border/80 disabled:bg-field-readonly disabled:text-ink-primary"
          :class="
            errorMessage
              ? 'border-semantic-danger focus:border-semantic-danger focus:ring-2 focus:ring-semantic-danger/20'
              : 'border-border hover:border-border-strong focus:border-brand-primary focus:ring-2 focus:ring-brand-ring/20'
          "
          :value="modelValue ?? ''"
          :rows="rows"
          :disabled="disabled"
          @input="updateValue"
          @blur="validate"
        ></textarea>

        <p
          v-if="errorMessage"
          class="mt-1 text-xs font-medium text-semantic-danger"
        >
          {{ errorMessage }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, inject, onMounted, onUnmounted } from 'vue';
import { resolveFieldColumnClass } from '@/utils/gridColumn';

const props = defineProps<{
  label: string;
  modelValue?: string | null;
  disabled?: boolean;
  rows?: number;
  columnClass?: string;
  // 4. Tambahkan prop rules dan hapus required
  rules?: Array<(val: any) => boolean | string>;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

// --- 5. LOGIKA VALIDASI ---
const errorMessage = ref<string>('');
const resolvedColumnClass = computed(() =>
  resolveFieldColumnClass(props.columnClass)
);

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

const validate = (): boolean => {
  if (props.disabled) return true;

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

// --- 6. INTEGRASI DENGAN APPFORM ---
const formContext = inject<{
  registerField: (fn: () => boolean) => void;
  unregisterField: (fn: () => boolean) => void;
} | null>('formContext', null);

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

function updateValue(event: Event) {
  const target = event.target as HTMLTextAreaElement;
  emit('update:modelValue', target.value);

  if (errorMessage.value) {
    errorMessage.value = '';
  }
}

defineExpose({ validate });
</script>
