<template>
  <div class="mx-auto mt-2 mb-8 w-full max-w-[960px]">
    <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_1.15fr]">
      <!-- Left Card: Module Description & Staging Info -->
      <div
        class="rounded-xl border border-border bg-surface p-6 shadow-card"
      >
        <h2 class="mb-2 text-base font-semibold text-ink-primary">
          {{ infoTitle }}
        </h2>
        <p class="mb-5 text-sm leading-relaxed text-ink-secondary">
          {{ infoDescription }}
        </p>

        <slot name="info-extra" />

        <div
          class="flex items-start gap-3 rounded-xl border border-semantic-warning-border bg-semantic-warning-soft p-4"
        >
          <span class="mt-0.5 shrink-0 text-semantic-warning" aria-hidden="true">
            <ShieldCheck :width="20" :height="20" />
          </span>
          <div class="flex flex-col gap-1">
            <p class="text-sm font-semibold text-semantic-warning-ink">
              {{ stagingNoticeTitle }}
            </p>
            <p class="text-xs leading-relaxed text-semantic-warning-ink/90">
              <slot name="staging-notice">
                File yang kamu unggah
                <strong class="font-semibold">tidak langsung masuk ke database</strong>.
                Kamu dapat melihat ringkasan, memfilter baris error, dan
                memperbaikinya langsung di layar sebelum konfirmasi akhir.
              </slot>
            </p>
          </div>
        </div>
      </div>

      <!-- Right Card: File Upload Dropzone -->
      <div
        class="flex flex-col rounded-xl border border-border bg-surface shadow-card"
      >
        <div
          class="flex items-start justify-between gap-4 border-b border-border px-6 py-5"
        >
          <div>
            <h2 class="mb-1 text-base font-semibold text-ink-primary">
              {{ uploadTitle }}
            </h2>
            <p class="text-xs text-ink-muted">{{ computedUploadSubtitle }}</p>
          </div>

          <div
            v-if="enableModeSelection"
            class="inline-flex shrink-0 rounded-md border border-border bg-surface-subtle p-0.5"
            role="group"
            aria-label="Mode Import"
          >
            <button
              type="button"
              class="cursor-pointer rounded px-2.5 py-1 text-xs transition-all disabled:cursor-not-allowed disabled:opacity-60"
              :class="
                mode === 'INSERT'
                  ? 'bg-surface font-semibold text-brand-primary shadow-2xs'
                  : 'font-medium text-ink-muted hover:text-ink-primary'
              "
              :disabled="uploading"
              @click="$emit('update:mode', 'INSERT')"
            >
              Insert
            </button>
            <button
              type="button"
              class="cursor-pointer rounded px-2.5 py-1 text-xs transition-all disabled:cursor-not-allowed disabled:opacity-60"
              :class="
                mode === 'UPDATE'
                  ? 'bg-surface font-semibold text-brand-primary shadow-2xs'
                  : 'font-medium text-ink-muted hover:text-ink-primary'
              "
              :disabled="uploading"
              @click="$emit('update:mode', 'UPDATE')"
            >
              Update
            </button>
          </div>
        </div>

        <div class="px-6 py-5">
          <div
            class="flex min-h-[205px] flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-7 text-center transition-colors duration-150"
            :class="[
              uploading ? 'cursor-wait opacity-75' : '',
              selectedFile
                ? 'cursor-default border-solid border-border bg-canvas'
                : isDragging
                ? 'cursor-pointer border-brand-primary bg-brand-soft'
                : 'cursor-pointer border-border-strong bg-surface hover:border-brand-primary hover:bg-brand-soft/40',
            ]"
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
              class="hidden"
              :accept="acceptAttribute"
              :disabled="uploading"
              @change="handleInputChange"
            />

            <template v-if="!selectedFile">
              <div
                class="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-primary"
              >
                <Upload :width="24" :height="24" />
              </div>
              <p class="mb-1.5 text-sm font-semibold text-ink-primary">
                Klik untuk memilih file atau seret &amp; lepas file disini
              </p>
              <p class="max-w-[360px] text-xs leading-relaxed text-ink-muted">
                Pastikan header kolom sesuai dengan file template yang sudah
                kamu download. Sistem akan memeriksa validitas setiap baris
                secara otomatis.
              </p>
            </template>

            <template v-else>
              <div
                class="flex w-full items-center gap-3 rounded-lg border border-border bg-surface p-3.5 text-left"
                @click.stop
              >
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-primary"
                >
                  <Page :width="22" :height="22" />
                </div>
                <div class="min-w-0 flex-1">
                  <p
                    class="truncate text-sm font-semibold text-ink-primary"
                    :title="selectedFile.name"
                  >
                    {{ selectedFile.name }}
                  </p>
                  <p class="mt-0.5 text-xs tabular-nums text-ink-muted">
                    {{ formatFileSize(selectedFile.size) }}
                    <span v-if="enableModeSelection"> · Mode {{ mode }}</span>
                  </p>
                </div>
                <button
                  type="button"
                  class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-semantic-danger-soft hover:text-semantic-danger disabled:cursor-not-allowed disabled:opacity-50"
                  title="Hapus file terpilih"
                  :disabled="uploading"
                  @click="clearFile"
                >
                  <Xmark :width="18" :height="18" />
                </button>
              </div>
              <button
                type="button"
                class="mt-3 cursor-pointer text-xs font-semibold text-brand-primary transition-colors hover:text-brand-hover hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                :disabled="uploading"
                @click.stop="openFilePicker"
              >
                Ganti file lain
              </button>
            </template>
          </div>

          <p
            v-if="displayError"
            class="mt-3 flex items-center gap-2 rounded-md border border-semantic-danger-border bg-semantic-danger-soft px-3 py-2 text-xs font-medium text-semantic-danger-ink"
          >
            <WarningCircle :width="16" :height="16" class="shrink-0" />
            <span>{{ displayError }}</span>
          </p>
        </div>

        <div class="flex items-center justify-end gap-2.5 px-6 pb-5">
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
