<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/40 p-4 backdrop-blur-xs"
      @click.self="closeModal"
    >
      <div
        class="w-full max-w-[500px] rounded-xl border border-border bg-surface p-6 shadow-modal"
      >
        <!-- Header -->
        <div class="flex items-start justify-between gap-4">
          <div>
            <h3 class="text-base font-semibold text-ink-primary">{{ title }}</h3>
            <p class="mt-0.5 text-xs text-ink-muted">
              {{ selectedFile ? 'File Selected' : subtitle }}
            </p>
          </div>
          <button
            type="button"
            class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
            aria-label="Close modal"
            @click="closeModal"
          >
            ✕
          </button>
        </div>

        <hr class="my-4 border-border" />

        <!-- State 1: Dropzone -->
        <div
          v-if="!selectedFile"
          class="cursor-pointer rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors duration-150"
          :class="
            isDragging
              ? 'border-brand-primary bg-brand-soft'
              : 'border-border-strong bg-canvas hover:border-brand-primary hover:bg-brand-soft/40'
          "
          @dragover.prevent="isDragging = true"
          @dragleave.prevent="isDragging = false"
          @drop.prevent="handleDrop"
          @click="triggerFileInput"
        >
          <input
            ref="fileInput"
            type="file"
            class="hidden"
            :accept="accept"
            @change="handleFileSelect"
          />

          <div class="flex flex-col items-center">
            <div
              class="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand-primary"
            >
              <i class="fas fa-arrow-up text-sm"></i>
            </div>
            <p class="text-sm font-medium text-ink-primary">
              Drag & Drop or
              <span class="font-semibold text-brand-primary underline">
                Choose file
              </span>
              to upload
            </p>
            <p class="mt-1 text-xs text-ink-muted">{{ hint }}</p>
            <p
              v-if="fileError"
              class="mt-2 text-xs font-medium text-semantic-danger"
            >
              {{ fileError }}
            </p>
          </div>
        </div>

        <!-- State 2: File Selected & Progress -->
        <div
          v-else
          class="flex items-start gap-3.5 rounded-xl border border-border bg-surface p-4"
        >
          <div
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-primary"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              class="h-6 w-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.6"
                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.6"
                d="M10.5 11h.01M8 16l2.5-2.5a1.5 1.5 0 012.12 0l2.88 2.88"
              />
            </svg>
          </div>

          <div class="min-w-0 flex-1">
            <div class="mb-1 flex items-center justify-between gap-2">
              <span class="truncate text-sm font-medium text-ink-primary">
                {{ selectedFile.name }}
              </span>
              <button
                type="button"
                class="shrink-0 cursor-pointer rounded p-1 text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
                aria-label="Remove file"
                @click="removeFile"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div
              class="mb-2 flex items-center justify-between text-xs tabular-nums text-ink-muted"
            >
              <div>
                <span>{{ formattedFileSize }}</span>
                <span v-if="uploadProgress < 100"> &middot; {{ timeLeft }}</span>
              </div>
              <span class="font-semibold text-ink-primary">
                {{ uploadProgress }}%
              </span>
            </div>

            <div class="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
              <div
                class="h-full rounded-full bg-brand-primary transition-all duration-200"
                :style="{ width: uploadProgress + '%' }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            class="h-9 cursor-pointer rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-subtle"
            @click="closeModal"
          >
            Cancel
          </button>
          <button
            type="button"
            class="h-9 cursor-pointer rounded-md bg-brand-primary px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
            :disabled="!selectedFile || uploadProgress < 100"
            @click="submitFile"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const props = withDefaults(
  defineProps<{
    isOpen: boolean;
    title?: string;
    subtitle?: string;
    accept?: string;
    hint?: string;
    maxSizeMb?: number;
  }>(),
  {
    title: 'Add New File',
    subtitle: 'Select a file to upload.',
    accept: '*/*',
    hint: 'Any file type',
  }
);

const emit = defineEmits(['close', 'upload']);

const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);
const selectedFile = ref<File | null>(null);
const fileError = ref('');

// State untuk progress bar
const uploadProgress = ref(0);
const timeLeft = ref('calculating...');
let progressInterval: number | null = null;

// Format ukuran file (KB/MB)
const formattedFileSize = computed(() => {
  if (!selectedFile.value) return '0 KB';
  const bytes = selectedFile.value.size;
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + 'KB';
  return (bytes / (1024 * 1024)).toFixed(2) + 'MB';
});

const triggerFileInput = () => {
  if (fileInput.value) fileInput.value.click();
};

const handleDrop = (event: DragEvent) => {
  isDragging.value = false;
  if (event.dataTransfer && event.dataTransfer.files.length > 0) {
    validateAndSetFile(event.dataTransfer.files[0]);
  }
};

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    validateAndSetFile(target.files[0]);
  }
};

// Proses file dan jalankan animasi progress bar
const validateAndSetFile = (file: File) => {
  const acceptedTypes = props.accept
    .split(',')
    .map((type) => type.trim().toLowerCase())
    .filter(Boolean);
  const fileName = file.name.toLowerCase();
  const isAccepted =
    acceptedTypes.includes('*/*') ||
    acceptedTypes.some((type) => {
      if (type.startsWith('.')) return fileName.endsWith(type);
      if (type.endsWith('/*')) return file.type.startsWith(type.slice(0, -1));
      return file.type.toLowerCase() === type;
    });

  if (!isAccepted) {
    selectedFile.value = null;
    uploadProgress.value = 0;
    if (progressInterval) clearInterval(progressInterval);
    if (fileInput.value) fileInput.value.value = '';
    fileError.value = `Unsupported file type. ${props.hint}`;
    return;
  }

  if (props.maxSizeMb && file.size > props.maxSizeMb * 1024 * 1024) {
    selectedFile.value = null;
    uploadProgress.value = 0;
    if (progressInterval) clearInterval(progressInterval);
    if (fileInput.value) fileInput.value.value = '';
    fileError.value = `File size exceeds the maximum limit of ${props.maxSizeMb}MB.`;
    return;
  }

  fileError.value = '';
  selectedFile.value = file;
  simulateUpload();
};

// Simulasi upload progress
const simulateUpload = () => {
  uploadProgress.value = 0;
  timeLeft.value = '2 seconds left';

  if (progressInterval) clearInterval(progressInterval);

  progressInterval = window.setInterval(() => {
    uploadProgress.value += Math.floor(Math.random() * 15) + 5;

    if (uploadProgress.value >= 100) {
      uploadProgress.value = 100;
      timeLeft.value = 'Completed';
      clearInterval(progressInterval!);
    } else if (uploadProgress.value > 80) {
      timeLeft.value = 'almost done...';
    } else if (uploadProgress.value > 40) {
      timeLeft.value = '1 second left';
    }
  }, 200);
};

const removeFile = () => {
  selectedFile.value = null;
  fileError.value = '';
  uploadProgress.value = 0;
  if (progressInterval) clearInterval(progressInterval);
  if (fileInput.value) fileInput.value.value = '';
};

const closeModal = () => {
  removeFile();
  emit('close');
};

const submitFile = () => {
  if (selectedFile.value && uploadProgress.value === 100) {
    emit('upload', selectedFile.value);
    closeModal();
  }
};
</script>
