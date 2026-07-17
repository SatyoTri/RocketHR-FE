<template>
  <div class="dropdown" :class="{ 'is-active': isOpen }" ref="dropdownRef">
    <div class="dropdown-trigger">
      <button
        class="button is-fullwidth"
        style="justify-content: space-between"
        aria-haspopup="true"
        aria-controls="dropdown-menu"
        @click="toggleDropdown"
      >
        <span>{{ selectedLabel || placeholder }}</span>
        <span class="icon is-small">
          <i class="fas fa-angle-down" aria-hidden="true"></i>
        </span>
      </button>
    </div>

    <div
      class="dropdown-menu"
      id="dropdown-menu"
      role="menu"
      style="width: 100%"
    >
      <div class="dropdown-content">
        <div v-if="searchable" class="dropdown-item">
          <div class="control has-icons-left">
            <input
              v-model="searchQuery"
              class="input is-small"
              type="text"
              placeholder="Cari..."
              @click.stop
            />
            <span class="icon is-small is-left">
              <i class="fas fa-search"></i>
            </span>
          </div>
        </div>
        <hr v-if="searchable" class="dropdown-divider" />

        <div style="max-height: 250px; overflow-y: auto">
          <a
            v-for="option in filteredOptions"
            :key="option.value"
            href="#"
            class="dropdown-item"
            :class="{ 'is-active': option.value === modelValue }"
            @click.prevent="selectOption(option)"
          >
            {{ option.label }}
          </a>

          <div
            v-if="!filteredOptions.length"
            class="dropdown-item has-text-grey"
          >
            Data tidak ditemukan
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps<{
  modelValue: string | number | null;
  options: any[];
  labelKey?: string;
  valueKey?: string;
  placeholder?: string;
  searchable?: boolean;
}>();

const emit = defineEmits(['update:modelValue', 'change']);

const defaultLabelKey = computed(() => props.labelKey || 'label');
const defaultValueKey = computed(() => props.valueKey || 'value');

const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);
const searchQuery = ref('');

const mappedOptions = computed(() => {
  return props.options.map((item) => ({
    label: item[defaultLabelKey.value] ?? item,
    value: item[defaultValueKey.value] ?? item,
    original: item,
  }));
});

const filteredOptions = computed(() => {
  if (!searchQuery.value) return mappedOptions.value;
  const lowerQuery = searchQuery.value.toLowerCase();
  return mappedOptions.value.filter((opt) =>
    String(opt.label).toLowerCase().includes(lowerQuery)
  );
});

const selectedLabel = computed(() => {
  const selected = mappedOptions.value.find(
    (opt) => opt.value === props.modelValue
  );
  return selected ? selected.label : null;
});

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
  if (!isOpen.value) searchQuery.value = '';
};

const selectOption = (option: any) => {
  emit('update:modelValue', option.value);
  emit('change', option.original);
  isOpen.value = false;
  searchQuery.value = '';
};

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
};

onMounted(() => document.addEventListener('click', handleClickOutside));
onUnmounted(() => document.removeEventListener('click', handleClickOutside));
</script>
