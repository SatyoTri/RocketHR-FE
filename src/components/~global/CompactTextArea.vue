<template>
  <div class="column" :class="columnClass">
    <div class="field compact-field">
      <label class="label compact-label">
        {{ label }}
        <!-- 1. Gunakan isRequiredIndicator -->
        <span v-if="isRequiredIndicator" class="has-text-danger">*</span>
      </label>

      <div class="control">
        <textarea
          class="textarea compact-textarea"
          :class="{ 'is-danger': errorMessage }"
          :value="modelValue"
          :rows="rows"
          :disabled="disabled"
          @input="updateValue"
          @blur="validate"
        ></textarea>
        <!-- 2. Tambahkan event @blur="validate" dan class dinamis is-danger -->

        <!-- 3. Tampilkan pesan error jika ada -->
        <p v-if="errorMessage" class="help is-danger">
          {{ errorMessage }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, inject, onMounted, onUnmounted } from 'vue';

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
  // Opsional: jika field disabled, anggap saja valid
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

  // 7. Hapus pesan error secara instan saat user mulai mengetik ulang
  if (errorMessage.value) {
    errorMessage.value = '';
  }
}

// 8. Expose validate agar bisa dipanggil oleh AppForm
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

.compact-textarea.is-danger {
  border-color: #f14668;
}
</style>
