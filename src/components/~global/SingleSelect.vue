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
          class="flex min-h-9.5 w-full select-none items-center justify-between rounded-lg border px-3 text-sm font-medium transition-colors duration-150"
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
            class="flex-1 truncate pr-2"
            :class="
              !modelValue || !displayLabel || displayLabel === placeholder
                ? 'text-ink-subtle'
                : 'text-ink-primary'
            "
          >
            <a
              v-if="
                disabled &&
                redirectRouteName &&
                modelValue !== null &&
                modelValue !== undefined &&
                modelValue !== ''
              "
              class="cursor-pointer font-medium text-brand-primary underline hover:text-brand-hover"
              @click.stop="handleRedirect"
            >
              {{ displayLabel }}
            </a>

            <span v-else>{{ displayLabel }}</span>
          </span>

          <div class="flex shrink-0 items-center gap-1.5">
            <button
              v-if="
                modelValue !== null &&
                modelValue !== undefined &&
                modelValue !== '' &&
                !disabled
              "
              type="button"
              class="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-ink-subtle transition-colors hover:bg-semantic-danger-soft hover:text-semantic-danger"
              title="Clear selection"
              @click.stop="clearSelection"
            >
              <i class="fas fa-times text-[11px]"></i>
            </button>

            <span
              class="pointer-events-none inline-flex items-center text-ink-muted transition-transform duration-150"
              :class="{ 'rotate-180': isOpen }"
            >
              <i class="fas fa-angle-down text-xs"></i>
            </span>
          </div>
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
                    option.value === modelValue
                      ? 'bg-brand-soft font-medium text-brand-active'
                      : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary'
                  "
                  @click.prevent="selectOption(option)"
                >
                  <span class="truncate">{{ option.label }}</span>

                  <span
                    v-if="option.value === modelValue"
                    class="ml-2 shrink-0 text-brand-primary"
                  >
                    <i class="fas fa-check text-xs"></i>
                  </span>
                </a>

                <div
                  v-if="loading"
                  class="py-3 text-center text-xs text-ink-muted"
                >
                  <i class="fas fa-circle-notch fa-spin"></i>
                </div>

                <div
                  v-if="!loading && mappedOptions.length === 0"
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
import { resolveFieldColumnClass } from '@/utils/gridColumn';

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
const resolvedColumnClass = computed(() =>
  resolveFieldColumnClass(props.columnClass)
);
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
