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
            :class="selectedLabel ? 'text-ink-primary' : 'text-ink-subtle'"
          >
            {{ selectedLabel || placeholder || 'Select...' }}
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
                    <i class="fas fa-search text-xs"></i>
                  </span>
                  <input
                    v-model="searchQuery"
                    class="h-8 w-full rounded-md border border-border bg-canvas pl-8 pr-2.5 text-xs text-ink-primary placeholder:text-ink-subtle focus:border-brand-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
                    type="text"
                    placeholder="Search..."
                    autocomplete="off"
                    @click.stop
                    @keydown.enter.prevent
                  />
                </div>
              </div>

              <div
                class="overflow-y-auto overflow-x-hidden py-1"
                :style="{ maxHeight: optionsMaxHeight }"
                @wheel.stop
                @touchmove.stop
              >
                <a
                  v-for="option in filteredOptions"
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
                  v-if="filteredOptions.length === 0"
                  class="px-3 py-3 text-center text-xs text-ink-muted"
                >
                  No data found
                </div>
              </div>
            </div>
          </div>
        </Teleport>
      </div>

      <p v-if="errorMessage" class="mt-1 text-xs font-medium text-semantic-danger">
        {{ errorMessage }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, inject, nextTick } from 'vue';
import { useDropdownMenuPosition } from '@/composables/useDropdownMenuPosition';
import { resolveFieldColumnClass } from '@/utils/gridColumn';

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
