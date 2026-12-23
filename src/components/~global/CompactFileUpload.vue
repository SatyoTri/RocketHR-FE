<template>
  <div v-if="canAccess" :class="resolvedColumnClass">
    <div class="mb-1.5">
      <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
        {{ label }}
        <span v-if="isRequiredIndicator" class="ml-0.5 text-semantic-danger">*</span>
      </label>

      <div>
        <!-- Uploaded / Selected File Card -->
        <div
          v-if="file || filePath"
          class="flex min-h-10 items-center justify-between gap-2 rounded-lg border px-3 py-1.5"
          :class="
            disabled
              ? 'border-border/80 bg-field-readonly'
              : 'border-border bg-surface'
          "
        >
          <div class="flex min-w-0 items-center gap-2.5">
            <div class="flex shrink-0 items-center text-base">
              <i :class="getFileIcon(fileName)"></i>
            </div>
            <div class="flex min-w-0 flex-col">
              <span
                class="max-w-[260px] truncate text-sm font-medium text-ink-primary"
                :title="fileName"
              >
                {{ fileName }}
              </span>
              <span class="text-[11px] leading-tight text-ink-muted">
                {{ file ? 'Local File' : 'Uploaded File' }}
              </span>
            </div>
          </div>

          <div class="flex shrink-0 items-center gap-1">
            <button
              type="button"
              class="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary"
              title="Preview in new tab"
              @click="previewFile"
            >
              <i class="fas fa-eye text-xs"></i>
            </button>

            <button
              type="button"
              class="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary disabled:cursor-not-allowed disabled:opacity-50"
              title="Download File"
              :disabled="isDownloading"
              @click="downloadFile"
            >
              <i
                class="text-xs"
                :class="
                  isDownloading ? 'fas fa-spinner fa-spin' : 'fas fa-download'
                "
              ></i>
            </button>

            <button
              v-if="!disabled"
              type="button"
              class="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-brand-border bg-brand-soft text-brand-primary transition-colors hover:bg-brand-border/40"
              title="Change File"
              @click="isUploadModalOpen = true"
            >
              <i class="fas fa-sync-alt text-xs"></i>
            </button>
          </div>
        </div>

        <!-- Empty State -->
        <div
          v-else
          class="flex min-h-10 items-center justify-between gap-2 rounded-lg border px-3 py-1.5"
          :class="
            disabled
              ? 'border-border/80 bg-field-readonly'
              : 'border-dashed border-border-strong bg-canvas'
          "
        >
          <div class="flex items-center gap-2 text-xs text-ink-muted">
            <i class="fas fa-paperclip text-ink-subtle"></i>
            <span>No file uploaded</span>
          </div>
          <button
            v-if="!disabled"
            type="button"
            class="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border border-brand-primary bg-surface px-2.5 text-xs font-medium text-brand-primary transition-colors hover:bg-brand-soft"
            @click="isUploadModalOpen = true"
          >
            <i class="fas fa-upload text-[11px]"></i>
            <span>Upload File</span>
          </button>
        </div>

        <!-- Validation Error Message -->
        <p
          v-if="errorMessage"
          class="mt-1 text-xs font-medium text-semantic-danger"
        >
          {{ errorMessage }}
        </p>
      </div>
    </div>

    <!-- Reusable File Upload Modal -->
    <FileUploadModal
      :is-open="isUploadModalOpen"
      :title="modalTitle || `Upload ${label}`"
      :subtitle="modalSubtitle"
      :accept="accept"
      :hint="hint"
      @close="isUploadModalOpen = false"
      @upload="handleFileChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, inject, onMounted, onUnmounted } from 'vue';
import FileUploadModal from '@/components/~global/file-upload/FileUploadModal.vue';
import { usePermission } from '@/composables/permission';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { resolveFieldColumnClass } from '@/utils/gridColumn';

const props = withDefaults(
  defineProps<{
    label?: string;
    file?: File | null;
    filePath?: string | null;
    disabled?: boolean;
    columnClass?: string;
    permission?: string;
    rules?: Array<(val: any) => boolean | string>;
    modalTitle?: string;
    modalSubtitle?: string;
    accept?: string;
    hint?: string;
  }>(),
  {
    label: 'File',
    file: null,
    filePath: null,
    disabled: false,
    columnClass: 'is-12',
    modalSubtitle: 'Select the file to upload.',
    accept:
      'application/pdf,image/jpeg,image/png,image/webp,.pdf,.jpg,.jpeg,.png,.webp',
    hint: 'PDF, JPG, PNG, or WebP',
  }
);

const emit = defineEmits<{
  'update:file': [file: File];
}>();

const { hasPermission } = usePermission();
const { notify } = useNotify();

const isUploadModalOpen = ref(false);
const isDownloading = ref(false);
const errorMessage = ref('');

const canAccess = computed(() => hasPermission(props.permission));
const resolvedColumnClass = computed(() =>
  resolveFieldColumnClass(props.columnClass)
);

const fileName = computed(() => {
  if (props.file) return props.file.name;
  if (props.filePath) return props.filePath.split('/').pop() || props.filePath;
  return '';
});

const isRequiredIndicator = computed(() => {
  if (!props.rules || props.rules.length === 0) return false;
  for (const rule of props.rules) {
    const testResult = rule(null);
    if (typeof testResult === 'string') return true;
  }
  return false;
});

const formContext = inject<{
  registerField: (fn: () => boolean) => void;
  unregisterField: (fn: () => boolean) => void;
} | null>('formContext', null);

const handleFileChange = (newFile: File) => {
  emit('update:file', newFile);
  if (errorMessage.value) errorMessage.value = '';
};

// Deteksi Icon Berdasarkan Ekstensi File
const getFileIcon = (name: string) => {
  const ext = name.split('.').pop()?.toLowerCase();
  if (ext === 'pdf') return 'far fa-file-pdf text-semantic-danger';
  if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext || '')) {
    return 'far fa-file-image text-semantic-info';
  }
  return 'far fa-file-alt text-ink-muted';
};

// Helper untuk mendeteksi MIME type dari ekstensi file
const getMimeType = (filename: string): string => {
  const ext = filename.split('.').pop()?.toLowerCase();
  switch (ext) {
    case 'pdf':
      return 'application/pdf';
    case 'png':
      return 'image/png';
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'webp':
      return 'image/webp';
    default:
      return 'application/octet-stream';
  }
};

// Helper untuk Mengambil File Blob yang Sudah Diperbaiki MIME Type-nya
const getBlobUrl = async (): Promise<{ url: string; isTemporary: boolean }> => {
  if (props.file) {
    return { url: URL.createObjectURL(props.file), isTemporary: true };
  }

  const path = props.filePath;
  if (!path) throw new Error('File path not found');

  if (/^(https?:\/\/|data:|blob:)/i.test(path)) {
    return { url: path, isTemporary: false };
  }

  const response = await api.get<Blob>(
    `/api/hcadmin/uploads/${path
      .replace(/^\/+/, '')
      .split('/')
      .map((segment) => encodeURIComponent(segment))
      .join('/')}`,
    { responseType: 'blob' }
  );

  // --- PERBAIKAN DI SINI ---
  // Tentukan MIME Type eksplisit agar browser tahu ini PDF/Gambar, bukan teks byte
  const mimeType = response.type || getMimeType(fileName.value);
  const blobWithExplicitType = new Blob([response], { type: mimeType });

  return {
    url: URL.createObjectURL(blobWithExplicitType),
    isTemporary: true,
  };
};
// Fitur Preview File
const previewFile = async () => {
  const previewWindow = window.open('about:blank', '_blank');

  if (!previewWindow) {
    notify({
      type: 'error',
      message: 'Allow pop-ups to preview the file.',
    });
    return;
  }

  previewWindow.opener = null;

  try {
    const { url } = await getBlobUrl();
    previewWindow.location.replace(url);
  } catch (error) {
    previewWindow.close();
    console.error('Failed to preview file:', error);
    notify({
      type: 'error',
      message: 'Unable to preview the file.',
    });
  }
};

// Fitur Download File
const downloadFile = async () => {
  isDownloading.value = true;
  try {
    const { url, isTemporary } = await getBlobUrl();

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName.value || 'downloaded-file';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    if (isTemporary) {
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
  } catch (error) {
    console.error('Failed to download file:', error);
    notify({
      type: 'error',
      message: 'Unable to download the file.',
    });
  } finally {
    isDownloading.value = false;
  }
};

const validate = (): boolean => {
  if (!canAccess.value) return true;

  if (props.rules && props.rules.length > 0) {
    const valueToTest = props.file || props.filePath;
    for (const rule of props.rules) {
      const result = rule(valueToTest);
      if (typeof result === 'string') {
        errorMessage.value = result;
        return false;
      }
    }
  }

  errorMessage.value = '';
  return true;
};

onMounted(() => {
  if (formContext) formContext.registerField(validate);
});

onUnmounted(() => {
  if (formContext) formContext.unregisterField(validate);
});

defineExpose({ validate });
</script>
