<template>
  <div class="column" :class="columnClass">
    <div class="field compact-field">
      <label v-if="label" class="label compact-label">
        {{ label }}
        <span v-if="required" class="has-text-danger">*</span>
      </label>

      <div class="control">
        <div
          class="dropdown"
          :class="{ 'is-active': isOpen }"
          ref="dropdownRef"
          style="width: 100%"
        >
          <div class="dropdown-trigger" style="width: 100%">
            <div
              class="input compact-input single-trigger"
              :class="{ 'is-disabled': disabled, 'is-focused': isOpen }"
              @click="handleToggle"
            >
              <span :class="{ 'has-text-grey': !modelValue }">
                {{ displayLabel }}
              </span>

              <span class="icon is-small has-text-grey chevron-icon">
                <i class="fas fa-angle-down"></i>
              </span>
            </div>
          </div>

          <div class="dropdown-menu" style="width: 100%; z-index: 50">
            <div class="dropdown-content compact-dropdown-content">
              <div v-if="searchable" class="dropdown-item">
                <div
                  class="control has-icons-left"
                  :class="{ 'is-loading': loading }"
                >
                  <input
                    v-model="searchQuery"
                    class="input compact-input"
                    type="text"
                    placeholder="Search..."
                    @click.stop
                  />
                  <span class="icon is-small is-left">
                    <i class="fas fa-search"></i>
                  </span>
                </div>
              </div>

              <hr
                v-if="searchable"
                class="dropdown-divider"
                style="margin: 0.2rem 0"
              />

              <div
                style="max-height: 250px; overflow-y: auto"
                @scroll="handleScroll"
              >
                <a
                  v-for="option in mappedOptions"
                  :key="option.value"
                  href="#"
                  class="dropdown-item compact-dropdown-item"
                  :class="{
                    'has-background-light': option.value === modelValue,
                  }"
                  @click.prevent="selectOption(option)"
                >
                  <span>{{ option.label }}</span>

                  <span
                    v-if="option.value === modelValue"
                    class="icon is-small has-text-grey"
                  >
                    <i class="fas fa-check"></i>
                  </span>
                </a>

                <div
                  v-if="loading && options.length > 0"
                  class="dropdown-item has-text-centered"
                >
                  <span class="icon is-small has-text-grey">
                    <i class="fas fa-circle-notch fa-spin"></i>
                  </span>
                </div>

                <div
                  v-if="!loading && options.length === 0"
                  class="dropdown-item has-text-grey"
                  style="font-size: 0.8rem"
                >
                  No data found
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { usePaginatedSelect } from '@/composables/usePaginatedSelect';

const props = defineProps<{
  label?: string;
  modelValue: string | number | null;
  url?: string;
  labelKey: string;
  valueKey: string;
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  required?: boolean;
  columnClass?: string;
  initialLabel?: string;
  options?: any[];
}>();

const emit = defineEmits(['update:modelValue', 'change']);

const handleToggle = () => {
  if (props.disabled) return;
  toggleDropdown();
};

const getNestedValue = (object: any, path: string) => {
  return path.split('.').reduce((value, key) => value?.[key], object);
};

const apiOptions = ref<any[]>([]);
const loading = ref(false);
const searchQuery = ref('');

const {
  isOpen,
  dropdownRef,
  options: apiOptionsData,
  toggleDropdown,
  closeDropdown,
  handleScroll,
} = usePaginatedSelect(props.url ?? '', props.labelKey);

const options = computed(() => {
  return props.options ?? apiOptionsData.value;
});

const cachedLabel = ref<string | null>(null);

const mappedOptions = computed(() => {
  return options.value.map((item: any) => ({
    label: getNestedValue(item, props.labelKey),
    value: getNestedValue(item, props.valueKey),
    original: item,
  }));
});

const displayLabel = computed(() => {
  const selected = mappedOptions.value.find(
    (opt) => opt.value === props.modelValue
  );

  if (selected) {
    cachedLabel.value = selected.label;
    return selected.label;
  }

  return (
    cachedLabel.value ?? props.initialLabel ?? props.placeholder ?? 'Select...'
  );
});

const selectOption = (option: any) => {
  emit('update:modelValue', option.value);

  emit('change', option.original);

  closeDropdown();
};
</script>

<style scoped>
.compact-field {
  margin-bottom: 0.4rem;
}

.compact-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: #000;
  margin-bottom: 0.25rem;
}

.compact-input {
  min-height: 32px;
  font-size: 0.8rem;
  padding: 0 0.65rem;
  border-radius: 4px;
}

.compact-input:focus,
.compact-input.is-focused {
  border-color: #0176d3;
  box-shadow: 0 0 0 1px #0176d3;
  outline: none;
}

.single-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  position: relative;
  background: #fff;
  border: 1px solid #dbdbdb;
  padding-right: 2rem;
}

.single-trigger.is-disabled {
  background: #f5f5f5;
  border-color: #f5f5f5;
  color: #7a7a7a;
  cursor: not-allowed;
}

.chevron-icon {
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: #a0aec0;
}

.compact-dropdown-content {
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
}

.compact-dropdown-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  padding: 0.375rem 1rem;
}
</style>
