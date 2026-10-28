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
          ref="dropdownRef"
          style="width: 100%"
        >
          <div class="dropdown-trigger" style="width: 100%">
            <div
              class="input compact-input single-trigger"
              :class="{
                'is-focused': isOpen,
                'is-disabled': disabled,
                'is-danger': errorMessage,
              }"
              @click="handleToggle"
            >
              <span
                class="trigger-text"
                :class="{ 'has-text-grey': !selectedLabel }"
              >
                {{ selectedLabel || placeholder || 'Select...' }}
              </span>

              <div class="trigger-icons">
                <span
                  v-if="
                    modelValue !== null &&
                    modelValue !== undefined &&
                    modelValue !== '' &&
                    !disabled
                  "
                  class="icon is-small has-text-grey clear-icon"
                  @click.stop="clearSelection"
                  title="Clear selection"
                >
                  <i class="fas fa-times"></i>
                </span>

                <span class="icon is-small has-text-grey chevron-icon">
                  <i class="fas fa-angle-down"></i>
                </span>
              </div>
            </div>
          </div>

          <Teleport to="body">
            <div
              v-if="isOpen"
              ref="menuRef"
              class="dropdown-menu custom-dropdown-menu"
              :style="menuStyle"
            >
              <div class="dropdown-content compact-dropdown-content">
                <div v-if="searchable" class="dropdown-item search-container">
                  <div class="control has-icons-left">
                    <input
                      v-model="searchQuery"
                      class="input compact-input"
                      type="text"
                      placeholder="Search..."
                      autocomplete="off"
                      @click.stop
                      @keydown.enter.prevent
                    />
                    <span class="icon is-small is-left">
                      <i class="fas fa-search"></i>
                    </span>
                  </div>
                </div>

                <hr v-if="searchable" class="dropdown-divider" />

                <div
                  class="options-scroll-container"
                  :style="{ maxHeight: optionsMaxHeight }"
                  @wheel.stop
                  @touchmove.stop
                >
                  <a
                    v-for="option in filteredOptions"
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
                    v-if="filteredOptions.length === 0"
                    class="dropdown-item has-text-grey"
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
import { ref, computed, onMounted, onUnmounted, inject, nextTick } from 'vue';
import { useDropdownMenuPosition } from '@/composables/useDropdownMenuPosition';

const props = defineProps<{
  modelValue: string | number | null | undefined;
  options: any[];
  label?: string;
  labelKey?: string;
  valueKey?: string;
  placeholder?: string;
  searchable?: boolean;
  columnClass?: string;
  disabled?: boolean;
  rules?: Array<(val: any) => boolean | string>;
}>();

const emit = defineEmits(['update:modelValue', 'change']);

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

const defaultLabelKey = computed(() => props.labelKey || 'label');
const defaultValueKey = computed(() => props.valueKey || 'value');

const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);
const searchQuery = ref('');
const { menuRef, menuStyle, optionsMaxHeight } = useDropdownMenuPosition(
  dropdownRef,
  isOpen,
  () => (props.searchable ? 58 : 8)
);

const mappedOptions = computed(() => {
  return props.options.map((item) => ({
    label: item?.[defaultLabelKey.value] ?? item,
    value: item?.[defaultValueKey.value] ?? item,
    original: item,
  }));
});

const filteredOptions = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase();

  if (!keyword) {
    return mappedOptions.value;
  }

  return mappedOptions.value.filter((option) =>
    String(option.label ?? '')
      .toLowerCase()
      .includes(keyword)
  );
});

const selectedLabel = computed(() => {
  const selected = mappedOptions.value.find(
    (option) => option.value === props.modelValue
  );

  return selected?.label ?? null;
});

const toggleDropdown = () => {
  const wasOpen = isOpen.value;
  isOpen.value = !isOpen.value;

  if (!isOpen.value) {
    searchQuery.value = '';

    if (wasOpen) {
      validate();
    }
  }
};

const handleToggle = () => {
  if (props.disabled) return;
  toggleDropdown();
};

const selectOption = (option: any) => {
  emit('update:modelValue', option.value);
  emit('change', option.original);

  isOpen.value = false;
  searchQuery.value = '';

  if (errorMessage.value) {
    errorMessage.value = '';
  }
};

const clearSelection = async () => {
  emit('update:modelValue', null);
  emit('change', null);

  await nextTick();
  validate();
};

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as Node;
  const clickedTrigger = dropdownRef.value?.contains(target);
  const clickedMenu = menuRef.value?.contains(target);

  if (isOpen.value && !clickedTrigger && !clickedMenu) {
    isOpen.value = false;
    searchQuery.value = '';
    validate();
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);

  if (formContext) {
    formContext.registerField(validate);
  }
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);

  if (formContext) {
    formContext.unregisterField(validate);
  }
});

defineExpose({ validate });
</script>

<style scoped>
.custom-dropdown-menu {
  position: fixed;
  display: block;
  z-index: 1000;
  padding-top: 4px;
  overflow: hidden;
}

.dropdown-content.compact-dropdown-content {
  padding: 0;
  background-color: var(--color-white-100) !important;
  box-shadow: 0 0.5em 1em -0.125em rgba(10, 10, 10, 0.1),
    0 0 0 1px rgba(10, 10, 10, 0.02);
}

/* 2. Buat search bar tetap di atas saat di-scroll */
.search-container {
  position: sticky;
  top: 0;
  z-index: 5;
  background-color: var(--color-white-100) !important;
  padding: 0.5rem 0.75rem;
}

.search-container .control {
  width: 100%;
}

.options-scroll-container {
  max-height: 150px;
  overflow-y: auto;
  overflow-x: hidden;
}

/* --- Style Pendukung Lainnya --- */
.dropdown {
  width: 100%;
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

.compact-input:disabled,
.single-trigger.is-disabled {
  background-color: var(--color-grey-50, var(--color-grey-50));
  border-color: var(--color-grey-200);
  color: var(--color-grey-500);
  cursor: not-allowed;
  opacity: 1;
}

.compact-input:focus,
.compact-input.is-focused {
  border-color: var(--color-blue-600);
  box-shadow: 0 0 0 1px var(--color-blue-600);
  outline: none;
}

.single-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  background-color: var(--color-white-100);
  border: 1px solid var(--color-grey-200);
  padding-right: 0.5rem;
  min-height: 32px;
  user-select: none;
}

.single-trigger.is-danger {
  border-color: var(--color-red-500);
}

.trigger-text {
  flex-grow: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-right: 0.5rem;
}

.trigger-icons {
  display: ter;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.clear-icon {
  cursor: pointer;
  border-radius: 50%;
  pointer-events: auto;
}

.clear-icon:hover {
  color: var(--color-red-500) !important;
}

.chevron-icon {
  pointer-events: none;
}

.compact-dropdown-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--font-size-b3);
  padding: 0.375rem 1rem;
  color: var(--color-grey-700) !important;
  background-color: var(--color-white-100);
}

.compact-dropdown-item:hover {
  background-color: var(--color-grey-50) !important;
}

.compact-dropdown-item.has-background-light {
  background-color: var(--color-blue-50) !important;
  color: var(--color-blue-600) !important;
}

.compact-dropdown-content .dropdown-divider {
  margin: 0.2rem 0;
  background-color: var(--color-grey-100);
}
</style>
