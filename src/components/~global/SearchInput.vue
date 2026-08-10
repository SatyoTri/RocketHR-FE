<template>
  <div class="">
    <div class="field has-addons">
      <div class="control">
        <input
          class="input is-small"
          type="text"
          :placeholder="placeholder"
          :value="modelValue"
          @input="updateValue"
          @keyup.enter="handleSearch"
        />
      </div>
      <div class="control">
        <button class="button is-info is-small" @click="handleSearch">
          Search
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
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
