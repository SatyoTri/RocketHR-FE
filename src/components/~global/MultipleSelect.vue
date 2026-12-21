<template>
  <div class="column" :class="columnClass">
    <div class="field compact-field">
      <label v-if="label" class="label compact-label">
        {{ label }}
        <span v-if="isRequiredIndicator" class="has-text-danger">*</span>
      </label>

      <div class="control">
        <div
          class="dropdown"
          :class="{ 'is-active': isOpen }"
          style="width: 100%"
        >
          <div class="dropdown-trigger" ref="dropdownRef" style="width: 100%">
            <div
              class="input compact-input multi-trigger"
              :class="{
                'is-disabled': disabled,
                'is-focused': isOpen,
                'is-danger': errorMessage,
              }"
              @click="handleToggle"
            >
              <span
                v-if="!modelValue || modelValue.length === 0"
                class="has-text-grey"
              >
                {{ placeholder ?? 'Select...' }}
              </span>

              <span
                v-for="val in modelValue"
                :key="val"
                class="tag is-light compact-tag"
              >
                {{ getLabel(val) }}

                <button
                  v-if="!disabled"
                  class="delete is-small"
                  @click.stop="removeOption(val)"
                ></button>
              </span>

              <span class="icon is-small has-text-grey chevron-icon">
                <i class="fas fa-angle-down"></i>
              </span>
            </div>
          </div>

          <Teleport to="body">
            <div
              v-if="isOpen"
              ref="menuRef"
              class="dropdown-menu teleported-dropdown-menu"
              :style="menuStyle"
            >
              <div class="dropdown-content compact-dropdown-content">
                <div v-if="searchable" class="dropdown-item search-container">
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
                      @keydown.enter.prevent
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
                  v-if="mappedOptions.length > 0"
                  class="dropdown-item action-buttons"
                >
                  <a
                    href="#"
                    @click.stop.prevent="selectAll"
                    class="has-text-info"
                    >Select All</a
                  >
                  <a
                    href="#"
                    @click.stop.prevent="clearAll"
                    class="has-text-danger"
                    >Clear All</a
                  >
                </div>
                <hr
                  v-if="mappedOptions.length > 0"
                  class="dropdown-divider"
                  style="margin: 0.2rem 0"
                />

                <div
                  class="options-scroll-container"
                  :style="{ maxHeight: optionsMaxHeight }"
                  @scroll="handleScroll"
                >
                  <a
                    v-for="option in mappedOptions"
                    :key="option.value"
                    href="#"
                    class="dropdown-item compact-dropdown-item"
                    :class="{
                      'has-background-light': isSelected(option.value),
                    }"
                    @click.stop.prevent="toggleOption(option)"
                  >
                    <span>
                      {{ option.label }}
                    </span>

                    <span
                      v-if="isSelected(option.value)"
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
                    class="dropdown-item has-text-grey text-b3"
                  >
                    No data found
                  </div>
                </div>
              </div>
            </div>
          </Teleport>
        </div>
      </div>
      <p v-if="errorMessage" class="help is-danger">{{ errorMessage }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  ref,
  watch,
  inject,
  onMounted,
  onBeforeUnmount,
  nextTick,
} from 'vue';
import { usePaginatedSelect } from '@/composables/usePaginatedSelect';
import { useDropdownMenuPosition } from '@/composables/useDropdownMenuPosition';
import { resolveDefaultDropdownLabel } from '@/utils/dropdownLabelFormatter';

const props = defineProps<{
  label?: string;
  modelValue: (string | number)[];
  url: string;
  labelKey: string;
  labelFormatter?: (item: any) => string;
  valueKey: string;
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  rules?: Array<(val: any) => boolean | string>;
  columnClass?: string;
  initialOptions?: any[];
}>();

const emit = defineEmits(['update:modelValue', 'change']);

const errorMessage = ref<string>('');

const isRequiredIndicator = computed(() => {
  if (!props.rules || props.rules.length === 0) return false;
  for (const rule of props.rules) {
    const testResult = rule([]);
    if (typeof testResult === 'string') return true;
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

const formContext = inject<{
  registerField: (fn: () => boolean) => void;
  unregisterField: (fn: () => boolean) => void;
} | null>('formContext', null);

onMounted(() => {
  if (formContext) {
    formContext.registerField(validate);
  }
});

onBeforeUnmount(() => {
  if (formContext) {
    formContext.unregisterField(validate);
  }
});

defineExpose({ validate });

const { isOpen, options, loading, searchQuery, toggleDropdown, handleScroll } =
  usePaginatedSelect(props.url, props.labelKey);
const dropdownRef = ref<HTMLElement | null>(null);
const { menuRef, menuStyle, optionsMaxHeight } = useDropdownMenuPosition(
  dropdownRef,
  isOpen,
  () => (props.searchable ? 120 : 65)
);

watch(isOpen, async (newVal, oldVal) => {
  if (oldVal === true && newVal === false) {
    await nextTick();
    validate();
  }
});

const selectedOriginals = ref<any[]>([]);
const cachedLabels = ref<Record<string | number, string>>({});

const formatItemLabel = (item: any) => {
  if (props.labelFormatter) {
    return props.labelFormatter(item);
  }
  return (
    resolveDefaultDropdownLabel(props.url, props.labelKey, item) ??
    item[props.labelKey]
  );
};

const initializeLabels = (items?: any[]) => {
  if (!items) return;
  items.forEach((item) => {
    cachedLabels.value[item[props.valueKey]] = formatItemLabel(item);
  });
};

watch(
  () => props.initialOptions,
  (value) => {
    initializeLabels(value);
  },
  { immediate: true, deep: true }
);

const mappedOptions = computed(() => {
  return options.value.map((item: any) => ({
    label: formatItemLabel(item),
    value: item[props.valueKey],
    original: item,
  }));
});

const isSelected = (val: string | number) => {
  return props.modelValue.includes(val);
};

const handleToggle = () => {
  if (props.disabled) return;
  toggleDropdown();
};

const getLabel = (val: string | number) => {
  if (cachedLabels.value[val]) {
    return cachedLabels.value[val];
  }
  const loaded = mappedOptions.value.find((opt) => opt.value === val);
  if (loaded) {
    cachedLabels.value[val] = loaded.label;
    return loaded.label;
  }
  return val;
};

const removeOption = async (val: string | number) => {
  if (props.disabled) return;

  const currentValues = [...props.modelValue];
  const index = currentValues.indexOf(val);

  if (index !== -1) {
    currentValues.splice(index, 1);
    selectedOriginals.value = selectedOriginals.value.filter(
      (item) => item[props.valueKey] !== val
    );

    emit('update:modelValue', currentValues);
    emit('change', selectedOriginals.value);

    await nextTick();
    validate();
  }
};

const toggleOption = (option: any) => {
  const currentValues = [...props.modelValue];
  const index = currentValues.indexOf(option.value);
  let originals = [...selectedOriginals.value];

  if (index === -1) {
    currentValues.push(option.value);
    originals.push(option.original);
    cachedLabels.value[option.value] = option.label;
  } else {
    currentValues.splice(index, 1);
    originals = originals.filter(
      (item) => item[props.valueKey] !== option.value
    );
  }

  selectedOriginals.value = originals;

  emit('update:modelValue', currentValues);
  emit('change', originals);

  if (errorMessage.value) {
    errorMessage.value = '';
  }
};

const selectAll = () => {
  if (props.disabled) return;

  const currentValues = [...props.modelValue];
  let originals = [...selectedOriginals.value];

  mappedOptions.value.forEach((option) => {
    if (!currentValues.includes(option.value)) {
      currentValues.push(option.value);
      originals.push(option.original);
      cachedLabels.value[option.value] = option.label;
    }
  });

  selectedOriginals.value = originals;

  emit('update:modelValue', currentValues);
  emit('change', originals);

  if (errorMessage.value) {
    errorMessage.value = '';
  }
};

const clearAll = async () => {
  if (props.disabled) return;

  selectedOriginals.value = [];

  emit('update:modelValue', []);
  emit('change', []);

  await nextTick();
  validate();
};

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as Node;
  if (
    isOpen.value &&
    !dropdownRef.value?.contains(target) &&
    !menuRef.value?.contains(target)
  ) {
    isOpen.value = false;
  }
};

onMounted(() => {
  if (formContext) {
    formContext.registerField(validate);
  }
  document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
  if (formContext) {
    formContext.unregisterField(validate);
  }
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
.teleported-dropdown-menu {
  display: block;
  z-index: 1000;
  overflow: hidden;
}

.search-container {
  position: sticky;
  top: 0;
  z-index: 1;
  background-color: var(--color-white-100);
}

.options-scroll-container {
  overflow-y: auto;
  overflow-x: hidden;
}

.compact-field {
  margin-bottom: 0.4rem;
}

.compact-label {
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary-900);
  margin-bottom: 0.25rem;
}

.compact-input {
  min-height: 32px;
  font-size: var(--font-size-b3);
  padding: 0 0.65rem;
  border-radius: var(--radius-control);
}

.compact-input:focus,
.compact-input.is-focused {
  border-color: var(--color-blue-600);
  box-shadow: 0 0 0 1px var(--color-blue-600);
  outline: none;
}

.multi-trigger {
  height: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding-top: 3px;
  padding-bottom: 3px;
  padding-right: 28px;
  cursor: pointer;
  position: relative;
  background: var(--color-white-100);
  border: 1px solid var(--color-grey-200);
}

.multi-trigger.is-disabled {
  background: var(--color-grey-50);
  border-color: var(--color-grey-50);
  color: var(--color-grey-500);
  cursor: not-allowed;
}

.multi-trigger.is-danger {
  border-color: var(--color-red-500);
}

.compact-tag {
  font-size: var(--font-size-c1);
  height: 20px;
}

.chevron-icon {
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: var(--color-grey-400);
}

.compact-dropdown-content {
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
}

.compact-dropdown-item {
  font-size: var(--font-size-b3);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.375rem 1rem;
}

.action-buttons {
  display: flex;
  justify-content: flex-start;
  gap: 1rem;
  padding: 0.25rem 1rem;
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
}

.action-buttons a:hover {
  text-decoration: underline;
}
</style>
