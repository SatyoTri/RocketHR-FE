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
  <div class="column is-6">
    <div class="compact-field">
      <label class="label compact-label">
        {{ label }}
      </label>

      <!-- Preview -->
      <div class="image-preview mb-2">
        <img v-if="previewUrl" :src="previewUrl" alt="preview" />

        <span v-else class="has-text-grey-light is-size-7">
          No image uploaded
        </span>
      </div>

      <!-- Input -->
      <div v-if="!disabled" class="file is-small has-name is-fullwidth">
        <label class="file-label">
          <input
            class="file-input"
            type="file"
            :accept="accept || 'image/*'"
            @change="onFileChange"
          />

          <span class="file-cta">
            <span class="file-icon">
              <i class="fas fa-upload"></i>
            </span>

            <span class="file-label"> Choose image </span>
          </span>

          <span class="file-name compact-file-name">
            {{ fileName || 'No file selected' }}
          </span>
        </label>
      </div>
    </div>
  </div>
</template>

<style scoped>
.image-preview {
  height: 130px;
  border: 1px solid #dbdbdb;
  border-radius: 6px;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 8px;
}

.image-preview img {
  max-height: 110px;
  max-width: 100%;
  object-fit: contain;
}

.compact-file-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
