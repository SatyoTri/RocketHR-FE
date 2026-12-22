<template>
  <div class="search-bar-group flex w-full items-center">
    <div class="relative flex flex-1 items-center">
      <Search
        width="15"
        height="15"
        class="pointer-events-none absolute left-3 text-ink-subtle"
      />
      <input
        class="h-9 w-full rounded-lg border border-border bg-canvas pl-9 pr-16 text-xs font-medium text-ink-primary placeholder:text-ink-subtle transition-all duration-150 hover:border-border-strong focus:border-brand-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
        type="text"
        :placeholder="placeholder"
        :value="modelValue"
        @input="updateValue"
        @keyup.enter="handleSearch"
      />

      <button
        v-if="modelValue"
        type="button"
        class="absolute right-14 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-ink-subtle transition-colors hover:bg-surface-subtle hover:text-ink-primary"
        title="Clear search"
        @click="clearSearch"
      >
        <Xmark width="13" height="13" />
      </button>

      <button
        type="button"
        class="absolute right-1.5 inline-flex h-6 cursor-pointer items-center rounded-md border border-border bg-surface px-2 text-[11px] font-semibold text-ink-secondary shadow-2xs transition-colors hover:border-brand-border hover:bg-brand-soft hover:text-brand-primary"
        @click="handleSearch"
      >
        Find
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Search, Xmark } from '@iconoir/vue';

withDefaults(
  defineProps<{
    modelValue: string;
    placeholder?: string;
  }>(),
  {
    placeholder: 'Search records...',
  }
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'search'): void;
}>();

const updateValue = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};

const clearSearch = () => {
  emit('update:modelValue', '');
  emit('search');
};

const handleSearch = () => {
  emit('search');
};
</script>
