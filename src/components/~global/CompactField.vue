<template>
  <div v-if="canAccess" :class="resolvedColumnClass">
    <div class="mb-1.5">
      <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
        {{ label }}
        <span v-if="isRequiredIndicator" class="ml-0.5 text-semantic-danger">*</span>
      </label>

      <div>
        <input
          class="h-9.5 w-full rounded-lg border bg-surface px-3 text-sm font-medium text-ink-primary placeholder:text-ink-subtle transition-colors duration-150 focus:outline-none disabled:cursor-default disabled:border-border/80 disabled:bg-field-readonly disabled:text-ink-primary"
          :class="[
            numericOnly ? 'tabular-nums' : '',
            errorMessage
              ? 'border-semantic-danger focus:border-semantic-danger focus:ring-2 focus:ring-semantic-danger/20'
              : 'border-border hover:border-border-strong focus:border-brand-primary focus:ring-2 focus:ring-brand-ring/20',
          ]"
          :type="type || 'text'"
          :inputmode="numericOnly ? 'decimal' : undefined"
          :value="displayValue"
          :disabled="disabled"
          @input="updateValue"
          @focus="handleFocus"
          @blur="handleBlur"
        />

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
import { computed, ref, inject, onMounted, onUnmounted } from 'vue';
import { usePermission } from '@/composables/permission';
import { resolveFieldColumnClass } from '@/utils/gridColumn';

const props = defineProps<{
  label: string;
  modelValue?: string | number | boolean | Date | null | undefined;
  type?: string;
  disabled?: boolean;
  columnClass?: string;
  permission?: string;
  rules?: Array<(val: any) => boolean | string>;
  numericOnly?: boolean;
  decimalPlaces?: number; // <--- PROP BARU
}>();

const emit = defineEmits<{
  'update:modelValue': [
    value: string | number | boolean | Date | null | undefined
  ];
}>();

const { hasPermission } = usePermission();
const errorMessage = ref<string>('');

const isFocused = ref<boolean>(false);
const rawInputValue = ref<string>('');

const canAccess = computed(() => hasPermission(props.permission));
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

const formContext = inject<{
  registerField: (fn: () => boolean) => void;
  unregisterField: (fn: () => boolean) => void;
} | null>('formContext', null);

// Fungsi pembantu untuk memformat angka murni menjadi currency / format angka
function formatNumeric(val: any): string {
  if (val === null || val === undefined || val === '') return '';
  const num = parseFloat(String(val));

  if (!isNaN(num)) {
    // Jika prop decimalPlaces tidak diisi, kita buat defaultnya 2 (agar backward compatible dengan form uang)
    const decimals = props.decimalPlaces ?? 2;

    const fixedStr = num.toFixed(decimals);
    const parts = fixedStr.split('.');

    // Format pemisah ribuan (titik)
    const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    // Jika butuh desimal, gabungkan. Jika tidak (decimals === 0), kembalikan integernya saja.
    return parts.length > 1 && decimals > 0
      ? `${integerPart},${parts[1]}`
      : integerPart;
  }
  return String(val);
}

const displayValue = computed(() => {
  if (!props.numericOnly) {
    return props.modelValue ?? '';
  }

  if (isFocused.value) {
    return rawInputValue.value;
  }

  return formatNumeric(props.modelValue);
});

function handleFocus() {
  if (props.numericOnly) {
    rawInputValue.value = formatNumeric(props.modelValue);
  }
  isFocused.value = true;
}

function updateValue(event: Event) {
  const target = event.target as HTMLInputElement;

  if (props.numericOnly) {
    // Jika decimalPlaces diatur ke 0, HANYA izinkan angka murni (tanpa koma desimal)
    const regex = props.decimalPlaces === 0 ? /[^0-9.]/g : /[^0-9.,]/g;

    let value = target.value.replace(regex, '');

    rawInputValue.value = value;
    target.value = value;

    // KONVERSI KE FORMAT BACKEND
    let backendValue = value.replace(/\./g, ''); // Hapus semua titik (pemisah ribuan)

    // Konversi koma terakhir menjadi desimal komputer jika tidak diset ke integer (0)
    if (props.decimalPlaces !== 0) {
      const lastCommaIndex = backendValue.lastIndexOf(',');
      if (lastCommaIndex !== -1) {
        const intPart = backendValue
          .substring(0, lastCommaIndex)
          .replace(/,/g, '');
        const decPart = backendValue
          .substring(lastCommaIndex + 1)
          .replace(/,/g, '');
        backendValue = `${intPart}.${decPart}`;
      }
    }

    emit('update:modelValue', backendValue);
  } else {
    emit('update:modelValue', target.value);
  }

  if (errorMessage.value) {
    errorMessage.value = '';
  }
}

function handleBlur() {
  isFocused.value = false;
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
