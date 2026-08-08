<template>
  <div class="">
    <div class="field has-addons">
      <div class="control">
        <input
          class="input is-small"
          type="text"
          placeholder="Search employee name..."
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
defineProps<{
  modelValue: string;
}>();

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
