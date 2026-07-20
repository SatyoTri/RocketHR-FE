<template>
  <div class="dropdown" :class="{ 'is-active': isOpen }" ref="dropdownRef">
    <div class="dropdown-trigger">
      <button
        class="button is-fullwidth"
        :class="{
          'is-loading': loading && options.length === 0 && !searchQuery,
        }"
        style="justify-content: space-between"
        @click="toggleDropdown"
      >
        <span>{{ displayLabel }}</span>
        <span class="icon is-small"><i class="fas fa-angle-down"></i></span>
      </button>
    </div>

    <div class="dropdown-menu" style="width: 100%">
      <div class="dropdown-content">
        <div v-if="searchable" class="dropdown-item">
          <div
            class="control has-icons-left"
            :class="{ 'is-loading': loading }"
          >
            <input
              v-model="searchQuery"
              class="input is-small"
              type="text"
              placeholder="Search..."
              @click.stop
            />
            <span class="icon is-small is-left"
              ><i class="fas fa-search"></i
            ></span>
          </div>
        </div>

        <hr v-if="searchable" class="dropdown-divider" />

        <div style="max-height: 250px; overflow-y: auto" @scroll="handleScroll">
          <a
            v-for="option in mappedOptions"
            :key="option.value"
            href="#"
            class="dropdown-item"
            :class="{ 'is-active': option.value === modelValue }"
            @click.prevent="selectOption(option)"
          >
            {{ option.label }}
          </a>

          <div
            v-if="loading && options.length > 0"
            class="dropdown-item has-text-centered"
          >
            <span class="icon is-small has-text-grey"
              ><i class="fas fa-circle-notch fa-spin"></i
            ></span>
          </div>
          <div
            v-if="!loading && options.length === 0"
            class="dropdown-item has-text-grey"
          >
            No data found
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
  modelValue: string | number | null;
  url: string;
  labelKey: string;
  valueKey: string;
  placeholder?: string;
  searchable?: boolean;
}>();

const emit = defineEmits(['update:modelValue', 'change']);

const {
  isOpen,
  dropdownRef,
  options,
  loading,
  searchQuery,
  toggleDropdown,
  closeDropdown,
  handleScroll,
} = usePaginatedSelect(props.url, props.labelKey);

const cachedLabel = ref<string | null>(null);

const mappedOptions = computed(() => {
  return options.value.map((item) => ({
    label: item[props.labelKey],
    value: item[props.valueKey],
    original: item,
  }));
});

const displayLabel = computed(() => {
  const selected = mappedOptions.value.find(
    (opt) => opt.value === props.modelValue
  );
  if (selected) cachedLabel.value = selected.label;
  return selected
    ? selected.label
    : cachedLabel.value || props.placeholder || 'Select...';
});

const selectOption = (option: any) => {
  emit('update:modelValue', option.value);
  emit('change', option.original);
  closeDropdown();
};
</script>
