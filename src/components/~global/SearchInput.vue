<template>
  <div class="">
    <div class="field has-addons">
      <div class="control is-expanded">
        <input
          class="input custom-input is-small"
          type="text"
          :placeholder="placeholder"
          :value="modelValue"
          @input="updateValue"
          @keyup.enter="handleSearch"
        />
      </div>
      <div class="control">
        <Button
          color="primary"
          size="small"
          @click="handleSearch"
          class="text-b"
        >
          Search
        </Button>
      </div>
    </div>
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

<style scoped lang="scss">
.input.custom-input {
  border-radius: var(--radius-control);
  background-color: var(--color-white-100);

  &.is-small {
    font-size: var(--font-size-b2);
    height: 2.25rem;
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }
}
</style>
