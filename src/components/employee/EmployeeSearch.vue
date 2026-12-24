<template>
  <SearchInput
    :model-value="modelValue"
    placeholder="Search employee name..."
    @update:model-value="emit('update:modelValue', $event)"
    @search="emit('search')"
  />
</template>

<script setup lang="ts">
import SearchInput from '@/components/~global/SearchInput.vue';

defineProps<{
  modelValue: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'search'): void;
}>();
</script>
