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
                'is-disabled': disabled,
                'is-focused': isOpen,
                'is-danger': errorMessage,
              }"
              @click="handleToggle"
            >
              <span
                class="trigger-text"
                :class="{
                  'has-text-grey':
                    !modelValue ||
                    !displayLabel ||
                    displayLabel === placeholder,
                }"
              >
                <a
                  v-if="
                    disabled &&
                    redirectRouteName &&
                    modelValue !== null &&
                    modelValue !== undefined &&
                    modelValue !== ''
                  "
                  class="has-text-grey has-text-weight-medium is-underlined"
                  @click.stop="handleRedirect"
                >
                  {{ displayLabel }}
                </a>

                <span v-else>
                  {{ displayLabel }}
                </span>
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

                <hr v-if="searchable" class="dropdown-divider" />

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

                  <div v-if="loading" class="dropdown-item has-text-centered">
                    <i class="fas fa-circle-notch fa-spin"></i>
                  </div>

                  <div
                    v-if="!loading && mappedOptions.length === 0"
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
import {
  computed,
  ref,
  inject,
  onMounted,
  onBeforeUnmount,
  watch,
  nextTick,
} from 'vue';
import { useRouter } from 'vue-router';
import { usePaginatedSelect } from '@/composables/usePaginatedSelect';
import { useDropdownMenuPosition } from '@/composables/useDropdownMenuPosition';
import { resolveDefaultDropdownLabel } from '@/utils/dropdownLabelFormatter';

const props = defineProps<{
  label?: string;
  modelValue: string | number | null | undefined;
  url?: string | null;
  queryParams?: Record<string, string | number | boolean | null | undefined>;
  labelKey: string;
  labelFormatter?: (item: any) => string;
  valueKey: string;
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  rules?: Array<(val: any) => boolean | string>;
  columnClass?: string;
  initialLabel?: string | number | null | undefined;
  options?: any[];
  redirectRouteName?: string;
  sortBy?: string;
}>();

const emit = defineEmits(['update:modelValue', 'change']);

const errorMessage = ref<string>('');
const router = useRouter();
const dropdownRef = ref<HTMLElement | null>(null);

const isRequiredIndicator = computed(() => {
  if (!props.rules || props.rules.length === 0) return false;
  for (const rule of props.rules) {
    const testResult = rule(null);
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

const {
  isOpen,
  options: apiOptionsData,
  loading,
  searchQuery,
  toggleDropdown,
  closeDropdown,
  handleScroll,
} = usePaginatedSelect(
  props.url ?? '',
  props.sortBy ?? props.labelKey,
  () => props.queryParams ?? {}
);

const { menuRef, menuStyle, optionsMaxHeight } = useDropdownMenuPosition(
  dropdownRef,
  isOpen,
  () => (props.searchable ? 65 : 8)
);

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as Node;
  if (
    isOpen.value &&
    !dropdownRef.value?.contains(target) &&
    !menuRef.value?.contains(target)
  ) {
    closeDropdown();
  }
};

onMounted(() => {
  if (formContext) {
    formContext.registerField(validate);
  }
  document.addEventListener('mousedown', handleClickOutside);
});

onBeforeUnmount(() => {
  if (formContext) {
    formContext.unregisterField(validate);
  }
  document.removeEventListener('mousedown', handleClickOutside);
});

watch(isOpen, async (newVal, oldVal) => {
  if (oldVal === true && newVal === false) {
    await nextTick();
    validate();
  }
});

const handleRedirect = () => {
  if (
    props.redirectRouteName &&
    props.modelValue !== null &&
    props.modelValue !== undefined &&
    props.modelValue !== ''
  ) {
    router.push({
      name: props.redirectRouteName,
      params: { id: String(props.modelValue) },
    });
  }
};

const handleToggle = () => {
  if (props.disabled) return;
  toggleDropdown();
};

const getNestedValue = (object: any, path: string) => {
  return path.split('.').reduce((value, key) => value?.[key], object);
};

const options = computed(() => {
  return props.options ?? apiOptionsData.value;
});

// 2. Update computed mappedOptions
const mappedOptions = computed(() => {
  return options.value.reduce((acc: any[], item: any) => {
    // Jika ada labelFormatter, gunakan itu. Jika tidak, cek default formatter (position/organization), lalu fallback ke labelKey
    const rawLabel = props.labelFormatter
      ? props.labelFormatter(item)
      : (resolveDefaultDropdownLabel(props.url, props.labelKey, item) ??
        getNestedValue(item, props.labelKey));

    if (
      rawLabel === null ||
      rawLabel === undefined ||
      rawLabel === 'null' ||
      String(rawLabel).trim() === ''
    ) {
      return acc;
    }

    acc.push({
      label: rawLabel,
      value: getNestedValue(item, props.valueKey),
      original: item,
    });

    return acc;
  }, []);
});

const cachedLabel = ref<string | null>(null);

const displayLabel = computed(() => {
  if (
    props.modelValue === null ||
    props.modelValue === undefined ||
    props.modelValue === ''
  ) {
    return props.placeholder || '';
  }

  const selected = mappedOptions.value.find(
    (opt) => opt.value === props.modelValue
  );

  let resultLabel: any = '';

  if (selected) {
    cachedLabel.value = selected.label;
    resultLabel = selected.label;
  } else {
    resultLabel =
      cachedLabel.value ?? props.initialLabel ?? props.placeholder ?? '';
  }

  // Jika terpilih dari initialLabel tapi ternyata nilainya 'null' harfiah, kembalikan ke placeholder
  if (
    resultLabel === 'null' ||
    resultLabel === null ||
    resultLabel === undefined
  ) {
    return props.placeholder || '';
  }

  return resultLabel;
});

const selectOption = (option: any) => {
  emit('update:modelValue', option.value);
  emit('change', option.original);

  closeDropdown();
  searchQuery.value = '';

  if (errorMessage.value) {
    errorMessage.value = '';
  }
};

const clearSelection = async () => {
  emit('update:modelValue', null);
  emit('change', null);
  cachedLabel.value = null;

  await nextTick();
  validate();
};

defineExpose({ validate });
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
  /* Disamakan dengan komponen pertama */
  color: var(--color-text-heading);
  margin-bottom: 0.25rem;
}

.compact-input {
  min-height: 32px;
  font-size: var(--font-size-b3);
  padding: 0 0.65rem;
  border-radius: var(--radius-control);
}

.single-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  background: var(--color-white-100);
  border: 1px solid var(--color-grey-200);
}

.single-trigger.is-disabled {
  background-color: var(--color-grey-50);
  border-color: var(--color-grey-200);
  /* Disamakan dengan komponen pertama */
  color: var(--color-text-disabled);
  cursor: not-allowed;
  opacity: 1;
  pointer-events: auto;
}

/* Ditambahkan agar sama dengan .compact-input:focus komponen pertama */
.single-trigger.is-focused {
  border-color: var(--color-border-focus);
  box-shadow: 0 0 0 1px var(--color-border-focus);
}

.trigger-text {
  flex-grow: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trigger-icons {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.clear-icon {
  cursor: pointer;
  border-radius: 50%;
}

.clear-icon:hover {
  /* Opsional: bisa diganti ke var(--color-text-danger) jika ada */
  color: var(--color-red-500) !important;
}

.single-trigger.is-danger {
  /* Disamakan dengan komponen pertama */
  border-color: var(--color-border-danger);
}

.compact-dropdown-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--font-size-b3);
  padding: 0.375rem 1rem;
}

.compact-dropdown-content,
.dropdown-content {
  background-color: var(--color-white-100) !important;
  box-shadow: 0 0.5em 1em -0.125em rgba(10, 10, 10, 0.1),
    0 0px 0 1px rgba(10, 10, 10, 0.02);
}

/* Styling item option */
.compact-dropdown-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--font-size-b3);
  padding: 0.375rem 1rem;
  color: var(--color-grey-700) !important;
  background-color: var(--color-white-100);
}

/* Efek saat item di-hover */
.compact-dropdown-item:hover {
  background-color: var(--color-grey-50) !important;
  color: var(--color-grey-700) !important;
}

/* Item yang sedang terpilih */
.compact-dropdown-item.has-background-light {
  background-color: var(--color-blue-50) !important;
  color: var(--color-blue-600) !important;
}

/* Mencegah teks "No data found" atau "Loading" ikut menghitam */
.dropdown-item {
  color: var(--color-grey-700);
  background-color: var(--color-white-100);
}
</style>
