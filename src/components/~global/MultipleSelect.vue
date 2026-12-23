<template>
  <div :class="resolvedColumnClass">
    <div class="mb-1.5">
      <label
        v-if="label"
        class="mb-1.5 block text-[11px] font-semibold text-ink-muted"
      >
        {{ label }}
        <span v-if="isRequiredIndicator" class="ml-0.5 text-semantic-danger">*</span>
      </label>

      <div ref="dropdownRef" class="relative w-full">
        <div
          class="relative flex min-h-9.5 w-full flex-wrap items-center gap-1.5 rounded-lg border py-1 pl-2.5 pr-8 text-sm font-medium transition-colors duration-150"
          :class="[
            disabled
              ? 'cursor-default border-border/80 bg-field-readonly text-ink-primary'
              : 'cursor-pointer bg-surface hover:border-border-strong',
            errorMessage
              ? 'border-semantic-danger ring-1 ring-semantic-danger/25'
              : isOpen
              ? 'border-brand-primary ring-2 ring-brand-ring/20'
              : !disabled
              ? 'border-border'
              : '',
          ]"
          @click="handleToggle"
        >
          <span
            v-if="!modelValue || modelValue.length === 0"
            class="text-sm text-ink-subtle"
          >
            {{ placeholder ?? 'Select...' }}
          </span>

          <span
            v-for="val in modelValue"
            :key="val"
            class="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-active"
          >
            <span class="max-w-[180px] truncate">{{ getLabel(val) }}</span>
            <button
              v-if="!disabled"
              type="button"
              class="inline-flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full text-brand-primary transition-colors hover:bg-brand-border/60 hover:text-brand-active"
              aria-label="Remove item"
              @click.stop="removeOption(val)"
            >
              <i class="fas fa-times text-[9px]"></i>
            </button>
          </span>

          <span
            class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted transition-transform duration-150"
            :class="{ 'rotate-180': isOpen }"
          >
            <i class="fas fa-angle-down text-xs"></i>
          </span>
        </div>

        <Teleport to="body">
          <div
            v-if="isOpen"
            ref="menuRef"
            class="fixed z-[99999] pt-1"
            :style="menuStyle"
          >
            <div
              class="overflow-hidden rounded-lg border border-border bg-surface shadow-popover"
            >
              <div
                v-if="searchable"
                class="sticky top-0 z-10 border-b border-border bg-surface p-2"
              >
                <div class="relative">
                  <span
                    class="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-ink-subtle"
                  >
                    <i
                      class="text-xs"
                      :class="
                        loading ? 'fas fa-circle-notch fa-spin' : 'fas fa-search'
                      "
                    ></i>
                  </span>
                  <input
                    v-model="searchQuery"
                    class="h-8 w-full rounded-md border border-border bg-canvas pl-8 pr-2.5 text-xs text-ink-primary placeholder:text-ink-subtle focus:border-brand-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
                    type="text"
                    placeholder="Search..."
                    @click.stop
                    @keydown.enter.prevent
                  />
                </div>
              </div>

              <div
                v-if="mappedOptions.length > 0"
                class="flex items-center gap-4 border-b border-border bg-canvas/60 px-3 py-1.5 text-xs font-semibold"
              >
                <a
                  href="#"
                  class="text-brand-primary hover:text-brand-hover hover:underline"
                  @click.stop.prevent="selectAll"
                >
                  Select All
                </a>
                <a
                  href="#"
                  class="text-semantic-danger hover:text-semantic-danger-hover hover:underline"
                  @click.stop.prevent="clearAll"
                >
                  Clear All
                </a>
              </div>

              <div
                class="overflow-y-auto overflow-x-hidden py-1"
                :style="{ maxHeight: optionsMaxHeight }"
                @scroll="handleScroll"
              >
                <a
                  v-for="option in mappedOptions"
                  :key="option.value"
                  href="#"
                  class="flex items-center justify-between px-3 py-2 text-sm transition-colors"
                  :class="
                    isSelected(option.value)
                      ? 'bg-brand-soft font-medium text-brand-active'
                      : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary'
                  "
                  @click.stop.prevent="toggleOption(option)"
                >
                  <span class="truncate">{{ option.label }}</span>

                  <span
                    v-if="isSelected(option.value)"
                    class="ml-2 shrink-0 text-brand-primary"
                  >
                    <i class="fas fa-check text-xs"></i>
                  </span>
                </a>

                <div
                  v-if="loading && options.length > 0"
                  class="py-3 text-center text-xs text-ink-muted"
                >
                  <i class="fas fa-circle-notch fa-spin"></i>
                </div>

                <div
                  v-if="!loading && options.length === 0"
                  class="px-3 py-3 text-center text-xs text-ink-muted"
                >
                  No data found
                </div>
              </div>
            </div>
          </div>
        </Teleport>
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
import { resolveFieldColumnClass } from '@/utils/gridColumn';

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
const resolvedColumnClass = computed(() =>
  resolveFieldColumnClass(props.columnClass)
);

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
