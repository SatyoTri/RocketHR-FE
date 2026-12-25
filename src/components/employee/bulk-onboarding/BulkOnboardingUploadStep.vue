<template>
  <div class="rounded-2xl border border-border bg-surface p-6 shadow-card">
    <div class="mx-auto max-w-xl space-y-4 text-center">
      <div
        class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand-action"
      >
        <i class="fas fa-file-upload text-2xl"></i>
      </div>
      <div>
        <h2 class="font-display text-base font-bold text-ink-primary">
          Unggah File Bulk Onboarding (.xlsx / .csv)
        </h2>
        <p class="mt-1 text-xs text-ink-muted">
          Sistem akan memvalidasi format tanggal, duplikasi NIP/username,
          referensi Company/Position/Grade/Bank, dan kuota karyawan sebelum
          menyimpan ke database.
        </p>
      </div>

      <input
        ref="fileInputRef"
        type="file"
        accept=".xlsx,.csv"
        class="block w-full cursor-pointer rounded-xl border border-dashed border-border-strong bg-canvas px-4 py-6 text-xs text-ink-primary"
        @change="onFileSelected"
      />

      <div class="flex items-center justify-center gap-2 pt-2">
        <Button
          color="primary"
          size="small"
          icon-left="fas fa-check-circle"
          :loading="uploading"
          :disabled="!selectedFile"
          @click="$emit('upload')"
        >
          Unggah &amp; Validasi Staging
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Button from '@/components/~global/Button.vue';

defineProps<{
  uploading: boolean;
}>();

defineEmits<{
  (e: 'upload'): void;
}>();

const selectedFile = defineModel<File | null>({ default: null });
const fileInputRef = ref<HTMLInputElement | null>(null);

const onFileSelected = (event: Event) => {
  const input = event.target as HTMLInputElement;
  selectedFile.value = input.files?.[0] ?? null;
};

const clearInput = () => {
  selectedFile.value = null;
  if (fileInputRef.value) {
    fileInputRef.value.value = '';
  }
};

defineExpose({ clearInput });
</script>
