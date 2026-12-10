<template>
  <div class="modal" :class="{ 'is-active': isOpen }">
    <div class="modal-background" @click="closeModal"></div>
    <div class="modal-content custom-modal-card">
      <div class="box custom-box">
        <!-- Header -->
        <div class="modal-header">
          <div class="header-text">
            <h3 class="title is-5 mb-1">{{ title }}</h3>
            <p class="subtitle is-6 has-text-grey">
              {{ selectedFile ? 'File Selected' : subtitle }}
            </p>
          </div>
          <button class="button is-white close-btn" @click="closeModal">
            <span class="icon">✕</span>
          </button>
        </div>

        <hr class="mt-4 mb-4" />

        <!-- State 1: Dropzone (Belum ada file) -->
        <div
          v-if="!selectedFile"
          class="dropzone-area"
          :class="{ 'is-dragging': isDragging }"
          @dragover.prevent="isDragging = true"
          @dragleave.prevent="isDragging = false"
          @drop.prevent="handleDrop"
          @click="triggerFileInput"
        >
          <input
            type="file"
            ref="fileInput"
            class="is-hidden"
            :accept="accept"
            @change="handleFileSelect"
          />

          <div class="dropzone-content">
            <span class="upload-icon mb-2">↑</span>
            <p class="has-text-weight-medium">
              Drag & Drop or <span class="has-text-link">Choose file</span> to
              upload
            </p>
            <p class="help-text mt-1">{{ hint }}</p>
            <p v-if="fileError" class="help is-danger mt-2">
              {{ fileError }}
            </p>
          </div>
        </div>

        <!-- State 2: File Selected & Uploading Progress -->
        <div v-else class="upload-progress-card">
          <div class="file-icon-wrapper">
            <!-- Icon File biru -->
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-blue-500)"
              class="file-svg"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M10.5 11h.01M8 16l2.5-2.5a1.5 1.5 0 012.12 0l2.88 2.88"
              />
            </svg>
          </div>

          <div class="file-details">
            <div class="file-header">
              <span class="file-name">{{ selectedFile.name }}</span>
              <button class="remove-file-btn" @click="removeFile">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div class="file-meta">
              <div class="meta-left">
                <span>{{ formattedFileSize }}</span>
                <span v-if="uploadProgress < 100">
                  &middot; {{ timeLeft }}</span
                >
              </div>
              <span class="upload-percentage">{{ uploadProgress }}%</span>
            </div>

            <div class="progress-track">
              <div
                class="progress-fill"
                :style="{ width: uploadProgress + '%' }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="modal-footer mt-5">
          <button class="button cancel-btn" @click="closeModal">Cancel</button>
          <button
            class="button continue-btn"
            :disabled="!selectedFile || uploadProgress < 100"
            @click="submitFile"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  </div>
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

<style scoped>
.custom-modal-card {
  width: 100%;
  max-width: 500px;
  border-radius: var(--radius-large);
}

.custom-box {
  border-radius: var(--radius-large);
  padding: 1.5rem;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.close-btn {
  border: 1px solid var(--color-grey-200);
  border-radius: var(--radius-container);
  width: 36px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* State 1: Dropzone Area */
.dropzone-area {
  border: 2px dashed var(--color-grey-300);
  border-radius: var(--radius-large);
  padding: 3rem 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: var(--color-grey-50);
}

.dropzone-area:hover,
.dropzone-area.is-dragging {
  border-color: var(--color-blue-600);
  background-color: var(--color-blue-50);
}

.upload-icon {
  font-size: var(--font-size-h3);
  font-weight: var(--font-weight-bold);
  display: block;
  color: var(--color-grey-600);
}

.help-text {
  color: var(--color-grey-400);
  font-size: var(--font-size-b2);
}

/* State 2: Upload Progress Card */
/* State 2: Upload Progress Card */
.upload-progress-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.25rem;
  border: 1px solid var(--color-grey-300);
  border-radius: var(--radius-container);
  background-color: var(--color-white-100);
}

.file-icon-wrapper {
  flex-shrink: 0;
  width: 44px;
  height: 52px;
}

.file-svg {
  width: 100%;
  height: 100%;
}

.file-details {
  flex: 1;
  min-width: 0; /* Penting agar text tidak overflow dari flex container */
  display: flex;
  flex-direction: column;
}

.file-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.file-name {
  font-size: var(--font-size-b1);
  font-weight: var(--font-weight-medium);
  color: var(--color-grey-800);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis; /* Menambahkan ... jika nama file kepanjangan */
  padding-right: 1rem;
}

.remove-file-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-grey-600);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  flex-shrink: 0;
}

.remove-file-btn:hover {
  color: var(--color-primary-800);
}

.file-meta {
  display: flex;
  justify-content: space-between; /* Mendorong persentase ke paling kanan */
  align-items: center;
  font-size: var(--font-size-b2);
  color: var(--color-grey-400);
  margin-bottom: 0.75rem; /* Jarak antara text meta dan progress bar */
}

.meta-left {
  display: flex;
  gap: 0.25rem;
}

.upload-percentage {
  font-weight: var(--font-weight-medium);
}

.progress-track {
  width: 100%;
  height: 6px;
  background-color: var(--color-grey-200);
  border-radius: 999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background-color: var(--color-green-400); /* Hijau progress bar */
  border-radius: 999px;
  transition: width 0.2s ease-in-out;
}

/* Footer Buttons */
/* ... (Pertahankan CSS footer sebelumnya) ... */

/* Footer Buttons */
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}

.cancel-btn {
  border-radius: var(--radius-container);
  border: 1px solid var(--color-grey-600);
  font-weight: var(--font-weight-medium);
}

.continue-btn {
  border-radius: var(--radius-container);
  background-color: var(--color-primary-500);
  color: white;
  border: none;
  font-weight: var(--font-weight-medium);
  transition: all 0.2s ease;
}

.continue-btn[disabled] {
  background-color: var(--color-grey-200);
  color: var(--color-grey-400);
  cursor: not-allowed;
}
</style>
