<template>
  <div v-if="canAccess" class="column" :class="columnClass">
    <div class="field compact-field">
      <label v-if="label" class="label compact-label">
        {{ label }}
        <span v-if="required" class="has-text-danger">*</span>
      </label>

      <div class="control compact-toggle-control">
        <label class="switch" :class="{ 'is-disabled': disabled }">
          <input
            type="checkbox"
            :checked="!!modelValue"
            :disabled="disabled"
            @change="onChange"
          />
          <span class="slider round"></span>
        </label>

        <span v-if="stateText" class="switch-text">
          {{ stateText }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePermission } from '@/composables/permission';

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

<style scoped>
.compact-field {
  margin-bottom: 0.4rem;
}

.compact-label {
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary-900);
  margin-bottom: 0.25rem;
}

.compact-toggle-control {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 32px;
}

/* Toggle Switch Base */
.switch {
  position: relative;
  display: inline-block;
  width: 38px;
  height: 20px;
  flex-shrink: 0;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

/* Slider Track */
.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--color-grey-300);
  transition: 0.2s ease-in-out;
}

.slider.round {
  border-radius: 20px;
}

/* Slider Thumb */
.slider:before {
  position: absolute;
  content: '';
  height: 14px;
  width: 14px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.2s ease-in-out;
  border-radius: 50%;
}

/* Active State */
input:checked + .slider {
  background-color: var(--color-blue-600);
}

input:checked + .slider:before {
  transform: translateX(18px);
}

/* Focus State */
input:focus + .slider {
  box-shadow: 0 0 0 1px var(--color-blue-600);
}

/* Disabled State */
.switch.is-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.switch.is-disabled .slider {
  cursor: not-allowed;
}

.switch-text {
  font-size: var(--font-size-b3);
  color: var(--color-grey-700);
  user-select: none;
}
</style>
