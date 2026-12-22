<template>
  <div class="flex w-full items-center gap-1.5">
    <div class="relative flex-1">
      <input
        class="h-9 w-full rounded-md border border-border bg-surface px-3 text-sm text-ink-primary placeholder:text-ink-subtle transition-colors duration-150 hover:border-border-strong focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
        type="text"
        :placeholder="placeholder"
        :value="modelValue"
        @input="updateValue"
        @keyup.enter="handleSearch"
      />
    </div>
    <Button color="primary" @click="handleSearch">
      Search
    </Button>
  </div>
</template>

<script setup lang="ts">
import Button from './Button.vue';

withDefaults(
  defineProps<{
    modelValue: string;
    placeholder?: string;
  }>(),
  {
    placeholder: 'Search...',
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

const handleSearch = () => {
  emit('search');
};
</script>
