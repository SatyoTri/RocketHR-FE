<template>
  <div class="search-bar-group flex w-full items-center gap-2">
    <div class="relative flex flex-1 items-center">
      <Search
        width="15"
        height="15"
        class="pointer-events-none absolute left-3 text-ink-subtle"
      />
      <input
        class="h-9 w-full rounded-lg border border-border bg-surface pl-9 pr-8 text-xs font-medium text-ink-primary placeholder:text-ink-subtle transition-all duration-150 hover:border-border-strong focus:border-brand-action focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
        type="text"
        :placeholder="placeholder"
        :value="modelValue"
        @input="updateValue"
        @keyup.enter="handleSearch"
      />

      <button
        v-if="modelValue"
        type="button"
        class="absolute right-2 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-ink-subtle transition-colors hover:bg-surface-subtle hover:text-ink-primary"
        title="Clear search"
        @click="clearSearch"
      >
        <Xmark width="13" height="13" />
      </button>
    </div>

    <button
      type="button"
      class="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-brand-primary bg-brand-primary px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-brand-hover active:bg-brand-active"
      @click="handleSearch"
    >
      Search
    </button>
  </div>
</template>

<script setup lang="ts">
import { nextTick } from 'vue';
import { Search, Xmark } from '@iconoir/vue';

withDefaults(
  defineProps<{
    modelValue: string;
    placeholder?: string;
  }>(),
  {
    placeholder: 'Search name, email, or phone...',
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
  nextTick(() => emit('search'));
};

const handleSearch = () => {
  emit('search');
};
</script>
