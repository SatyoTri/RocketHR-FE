<template>
  <div class="import-upload-step">
    <div class="upload-grid">
      <!-- Left Card: Module Description & Staging Info -->
      <div class="import-card info-card">
        <h2 class="card-heading">{{ infoTitle }}</h2>
        <p class="card-description">
          {{ infoDescription }}
        </p>

        <slot name="info-extra" />

        <div class="staging-callout">
          <span class="callout-icon" aria-hidden="true">
            <ShieldCheck :width="20" :height="20" />
          </span>
          <div class="callout-content">
            <p class="callout-title">{{ stagingNoticeTitle }}</p>
            <p class="callout-text">
              <slot name="staging-notice">
                File yang kamu unggah
                <strong>tidak langsung masuk ke database</strong>. Kamu dapat
                melihat ringkasan, memfilter baris error, dan memperbaikinya
                langsung di layar sebelum konfirmasi akhir.
              </slot>
            </p>
          </div>
        </div>
      </div>

      <!-- Right Card: File Upload Dropzone -->
      <div class="import-card upload-card">
        <div class="upload-card-header">
          <div>
            <h2 class="card-heading mb-1">{{ uploadTitle }}</h2>
            <p class="card-subtext">{{ computedUploadSubtitle }}</p>
          </div>

          <div
            v-if="enableModeSelection"
            class="mode-switcher"
            role="group"
            aria-label="Mode Import"
          >
            <button
              type="button"
              class="mode-pill"
              :class="{ 'is-active': mode === 'INSERT' }"
              :disabled="uploading"
              @click="$emit('update:mode', 'INSERT')"
            >
              Insert
            </button>
            <button
              type="button"
              class="mode-pill"
              :class="{ 'is-active': mode === 'UPDATE' }"
              :disabled="uploading"
              @click="$emit('update:mode', 'UPDATE')"
            >
              Update
            </button>
          </div>
        </div>

        <div class="upload-card-body">
          <div
            class="dropzone"
            :class="{
              'is-dragging': isDragging,
              'has-file': Boolean(selectedFile),
              'is-uploading': uploading,
            }"
            role="button"
            tabindex="0"
            @click="openFilePicker"
            @keydown.enter.prevent="openFilePicker"
            @keydown.space.prevent="openFilePicker"
            @dragenter.prevent="isDragging = true"
            @dragover.prevent="isDragging = true"
            @dragleave.prevent="isDragging = false"
            @drop.prevent="handleDrop"
          >
            <input
              ref="fileInputRef"
              type="file"
              class="is-hidden"
              :accept="acceptAttribute"
              :disabled="uploading"
              @change="handleInputChange"
            />

            <template v-if="!selectedFile">
              <div class="dropzone-icon">
                <Upload :width="26" :height="26" />
              </div>
              <p class="dropzone-title">
                Klik untuk memilih file atau seret &amp; lepas file disini
              </p>
              <p class="dropzone-helper">
                Pastikan header kolom sesuai dengan file template yang sudah
                kamu download. Sistem akan memeriksa validitas setiap baris
                secara otomatis.
              </p>
            </template>

            <template v-else>
              <div class="selected-file-preview" @click.stop>
                <div class="file-icon-badge">
                  <Page :width="24" :height="24" />
                </div>
                <div class="file-meta">
                  <p class="file-name" :title="selectedFile.name">
                    {{ selectedFile.name }}
                  </p>
                  <p class="file-size">
                    {{ formatFileSize(selectedFile.size) }}
                    <span v-if="enableModeSelection"> · Mode {{ mode }}</span>
                  </p>
                </div>
                <button
                  type="button"
                  class="file-remove-btn"
                  title="Hapus file terpilih"
                  :disabled="uploading"
                  @click="clearFile"
                >
                  <Xmark :width="18" :height="18" />
                </button>
              </div>
              <button
                type="button"
                class="change-file-link"
                :disabled="uploading"
                @click.stop="openFilePicker"
              >
                Ganti file lain
              </button>
            </template>
          </div>

          <p v-if="displayError" class="upload-error-banner">
            <WarningCircle :width="16" :height="16" />
            <span>{{ displayError }}</span>
          </p>
        </div>

        <div class="upload-card-footer">
          <Button
            color="secondary"
            size="small"
            :disabled="!selectedFile || uploading"
            @click="clearFile"
          >
            Batal
          </Button>
          <Button
            color="primary"
            size="small"
            :loading="uploading"
            :disabled="!selectedFile || uploading"
            @click="submitFile"
          >
            Unggah &amp; Validasi
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  Page,
  ShieldCheck,
  Upload,
  WarningCircle,
  Xmark,
} from '@iconoir/vue';
import Button from '@/components/~global/Button.vue';
import type { ImportMode } from '@/types/import/import.types';

const props = withDefaults(
  defineProps<{
    infoTitle?: string;
    infoDescription: string;
    stagingNoticeTitle?: string;
    uploadTitle?: string;
    uploadSubtitle?: string;
    acceptedExtensions?: string[];
    maxFileSizeMb?: number;
    uploading?: boolean;
    errorMessage?: string | null;
    enableModeSelection?: boolean;
    mode?: ImportMode;
  }>(),
  {
    infoTitle: 'Apa yang akan kamu import?',
    stagingNoticeTitle: 'Aman dengan Mode Staging',
    uploadTitle: 'Unggah File ke Staging Area',
    uploadSubtitle: '',
    acceptedExtensions: () => ['.xlsx', '.xls', '.csv'],
    maxFileSizeMb: 10,
    uploading: false,
    errorMessage: null,
    enableModeSelection: true,
    mode: 'INSERT',
  }
);

const emit = defineEmits<{
  upload: [file: File];
  'update:mode': [mode: ImportMode];
  clearError: [];
}>();

const fileInputRef = ref<HTMLInputElement | null>(null);
const selectedFile = ref<File | null>(null);
const localError = ref<string | null>(null);
const isDragging = ref(false);

const acceptAttribute = computed(() => props.acceptedExtensions.join(','));

const computedUploadSubtitle = computed(() => {
  if (props.uploadSubtitle) return props.uploadSubtitle;
  return `Format: ${props.acceptedExtensions.join(', ')} (Maks. ${
    props.maxFileSizeMb
  }MB)`;
});

const displayError = computed(() => localError.value || props.errorMessage);

function openFilePicker(): void {
  if (props.uploading) return;
  fileInputRef.value?.click();
}

function validateAndSetFile(file: File): void {
  localError.value = null;
  emit('clearError');

  const lowerName = file.name.toLowerCase();
  const hasValidExt = props.acceptedExtensions.some((ext) =>
    lowerName.endsWith(ext.toLowerCase())
  );

  if (!hasValidExt) {
    localError.value = `Format file tidak didukung. Gunakan file ${props.acceptedExtensions.join(
      ', '
    )}.`;
    return;
  }

  const maxBytes = props.maxFileSizeMb * 1024 * 1024;
  if (file.size > maxBytes) {
    localError.value = `Ukuran file melebihi batas maksimal ${props.maxFileSizeMb}MB.`;
    return;
  }

  selectedFile.value = file;
}

function handleInputChange(event: Event): void {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (file) {
    validateAndSetFile(file);
  }
}

function handleDrop(event: DragEvent): void {
  isDragging.value = false;
  if (props.uploading) return;
  const file = event.dataTransfer?.files.item(0);
  if (file) {
    validateAndSetFile(file);
  }
}

function clearFile(): void {
  selectedFile.value = null;
  localError.value = null;
  emit('clearError');
}

function submitFile(): void {
  if (!selectedFile.value || props.uploading) return;
  emit('upload', selectedFile.value);
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

defineExpose({
  clearFile,
});
</script>

<style scoped lang="scss">
.import-upload-step {
  width: 100%;
  max-width: 960px;
  margin: 0.5rem auto 2rem;
}

.upload-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 1.75rem;
  align-items: start;
}

.import-card {
  background-color: var(--color-white-100);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--radius-large);
  box-shadow: 0 10px 28px rgba(17, 24, 39, 0.06);
}

.info-card {
  padding: 1.75rem;
}

.card-heading {
  font-size: var(--font-size-h5);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-heading);
  margin-bottom: 0.65rem;
}

.card-description {
  font-size: var(--font-size-b3);
  line-height: 1.6;
  color: var(--color-grey-600);
  margin-bottom: 1.5rem;
}

.card-subtext {
  font-size: var(--font-size-c1);
  color: var(--color-grey-500);
}

.staging-callout {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem 1.1rem;
  border-radius: 10px;
  border: 1px solid var(--color-yellow-400);
  background-color: var(--color-yellow-50);
}

.callout-icon {
  color: var(--color-yellow-600);
  flex-shrink: 0;
  margin-top: 2px;
}

.callout-content {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.callout-title {
  font-size: var(--font-size-b3);
  font-weight: var(--font-weight-semibold);
  color: var(--color-yellow-700);
}

.callout-text {
  font-size: var(--font-size-c1);
  line-height: 1.55;
  color: var(--color-yellow-800);

  strong {
    color: var(--color-yellow-900);
    font-weight: var(--font-weight-semibold);
  }
}

.upload-card {
  display: flex;
  flex-direction: column;
}

.upload-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.5rem 1.75rem 1.1rem;
  border-bottom: 1px solid var(--color-grey-200);
}

.mode-switcher {
  display: inline-flex;
  padding: 3px;
  border-radius: var(--radius-control);
  background-color: var(--color-grey-100);
  border: 1px solid var(--color-grey-200);
  flex-shrink: 0;
}

.mode-pill {
  border: none;
  background: transparent;
  padding: 0.25rem 0.65rem;
  border-radius: 4px;
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-medium);
  color: var(--color-grey-600);
  cursor: pointer;
  transition: all 0.15s ease;

  &.is-active {
    background-color: var(--color-white-100);
    color: var(--color-primary-800);
    font-weight: var(--font-weight-semibold);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}

.upload-card-body {
  padding: 1.5rem 1.75rem 1.25rem;
}

.dropzone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 205px;
  padding: 1.75rem 1.5rem;
  border: 1.5px dashed var(--color-grey-300);
  border-radius: 10px;
  background-color: var(--color-white-100);
  text-align: center;
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;

  &:hover,
  &.is-dragging {
    border-color: var(--color-green-600);
    background-color: var(--color-green-50);
  }

  &.has-file {
    border-style: solid;
    border-color: var(--color-grey-200);
    background-color: var(--color-grey-50);
    cursor: default;
  }

  &.is-uploading {
    cursor: wait;
    opacity: 0.75;
  }
}

.dropzone-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary-700);
  margin-bottom: 0.85rem;
}

.dropzone-title {
  font-size: var(--font-size-b3);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-heading);
  margin-bottom: 0.45rem;
}

.dropzone-helper {
  font-size: var(--font-size-c1);
  line-height: 1.5;
  color: var(--color-grey-500);
  max-width: 360px;
}

.selected-file-preview {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  width: 100%;
  padding: 0.9rem 1rem;
  border-radius: 8px;
  border: 1px solid var(--color-grey-200);
  background-color: var(--color-white-100);
  text-align: left;
}

.file-icon-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background-color: var(--color-green-50);
  color: var(--color-green-700);
  flex-shrink: 0;
}

.file-meta {
  flex: 1;
  min-width: 0;
}

.file-name {
  font-size: var(--font-size-b2);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-heading);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-size {
  font-size: var(--font-size-c1);
  color: var(--color-grey-500);
  margin-top: 0.1rem;
}

.file-remove-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--color-grey-500);
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: var(--color-red-50);
    color: var(--color-red-600);
  }
}

.change-file-link {
  margin-top: 0.85rem;
  border: none;
  background: transparent;
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
  color: var(--color-blue-600);
  cursor: pointer;

  &:hover:not(:disabled) {
    text-decoration: underline;
  }
}

.upload-error-banner {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.85rem;
  padding: 0.6rem 0.85rem;
  border-radius: var(--radius-control);
  background-color: var(--color-red-50);
  border: 1px solid var(--color-red-200);
  color: var(--color-red-700);
  font-size: var(--font-size-c1);
}

.upload-card-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 0 1.75rem 1.5rem;
}

@media screen and (max-width: 900px) {
  .upload-grid {
    grid-template-columns: 1fr;
  }
}
</style>
