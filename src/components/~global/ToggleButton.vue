<template>
  <div v-if="canAccess" :class="resolvedColumnClass">
    <div class="mb-1.5">
      <label
        v-if="label"
        class="mb-1.5 block text-[11px] font-semibold text-ink-muted"
      >
        {{ label }}
        <span v-if="required" class="ml-0.5 text-semantic-danger">*</span>
      </label>

      <div class="flex min-h-9 items-center gap-2.5">
        <label
          class="relative inline-flex shrink-0 items-center"
          :class="disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'"
        >
          <input
            type="checkbox"
            class="peer sr-only"
            :checked="!!modelValue"
            :disabled="disabled"
            @change="onChange"
          />
          <span
            class="h-5 w-9 rounded-full bg-border-strong transition-colors duration-200 peer-checked:bg-brand-primary peer-focus-visible:ring-2 peer-focus-visible:ring-brand-ring/40 peer-focus-visible:ring-offset-1"
          ></span>
          <span
            class="pointer-events-none absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-200 peer-checked:translate-x-4"
          ></span>
        </label>

        <span
          v-if="stateText"
          class="select-none text-sm font-medium text-ink-secondary"
        >
          {{ stateText }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePermission } from '@/composables/permission';
import { resolveFieldColumnClass } from '@/utils/gridColumn';

const props = withDefaults(
  defineProps<{
    label?: string;
    modelValue?: boolean | null;
    disabled?: boolean;
    required?: boolean;
    columnClass?: string;
    permission?: string;
    trueText?: string;
    falseText?: string;
  }>(),
  {
    modelValue: false,
    disabled: false,
    required: false,
  }
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'change', value: boolean): void;
}>();

const { hasPermission } = usePermission();

const canAccess = computed(() => hasPermission(props.permission));
const resolvedColumnClass = computed(() =>
  resolveFieldColumnClass(props.columnClass)
);

const stateText = computed(() => {
  if (props.modelValue) {
    return props.trueText || '';
  }
  return props.falseText || '';
});

function onChange(event: Event) {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.checked);
  emit('change', target.checked);
}
</script>
