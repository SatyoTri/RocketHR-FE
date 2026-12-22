<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  label?: string;
  modelValue?: File | null;
  imageUrl?: string | null;
  disabled?: boolean;
  accept?: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', file: File | null): void;
}>();

const previewUrl = ref<string | null>(props.imageUrl ?? null);
const fileName = ref('');

watch(
  () => props.imageUrl,
  (value) => {
    if (value) {
      previewUrl.value = value;
    }
  }
);

const onFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];

  if (!file) {
    return;
  }

  fileName.value = file.name;
  previewUrl.value = URL.createObjectURL(file);
  emit('update:modelValue', file);
};
</script>

<template>
  <div class="column is-6 col-span-12 md:col-span-6">
    <div class="mb-1.5">
      <label
        v-if="label"
        class="mb-1.5 block text-xs font-semibold text-ink-primary"
      >
        {{ label }}
      </label>

      <div
        class="mb-2 flex h-[132px] items-center justify-center rounded-md border border-border bg-canvas p-2"
      >
        <img
          v-if="previewUrl"
          :src="previewUrl"
          alt="preview"
          class="max-h-[112px] max-w-full object-contain"
        />
        <span v-else class="text-xs text-ink-subtle">No image uploaded</span>
      </div>

      <label
        v-if="!disabled"
        class="flex h-9 w-full cursor-pointer items-center overflow-hidden rounded-md border border-border bg-surface text-xs transition-colors hover:border-border-strong"
      >
        <input
          class="sr-only"
          type="file"
          :accept="accept || 'image/*'"
          @change="onFileChange"
        />

        <span
          class="inline-flex h-full shrink-0 items-center gap-1.5 border-r border-border bg-surface-subtle px-3 font-medium text-ink-primary"
        >
          <i class="fas fa-upload text-[11px] text-brand-primary"></i>
          <span>Choose image</span>
        </span>

        <span class="truncate px-3 text-ink-muted">
          {{ fileName || 'No file selected' }}
        </span>
      </label>
    </div>
  </div>
</template>
