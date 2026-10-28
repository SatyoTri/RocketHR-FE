<template>
  <div v-if="canAccess" class="column" :class="columnClass">
    <div class="field compact-field">
      <label class="label compact-label">
        {{ label }}
        <span v-if="isRequiredIndicator" class="has-text-danger">*</span>
      </label>

      <div class="file-uploader-wrapper">
        <!-- Tampilan Jika Ada File (Uploaded atau Selected) -->
        <div v-if="file || filePath" class="file-card">
          <div class="file-info">
            <div class="file-icon">
              <i :class="getFileIcon(fileName)"></i>
            </div>
            <div class="file-details">
              <span class="file-name" :title="fileName">{{ fileName }}</span>
              <span class="file-source-tag">
                {{ file ? 'Local File' : 'Uploaded File' }}
              </span>
            </div>
          </div>

          <!-- Group Action Buttons -->
          <div class="file-actions">
            <!-- Preview Button -->
            <button
              type="button"
              class="button is-small is-light"
              title="Preview in new tab"
              @click="previewFile"
            >
              <span class="icon"><i class="fas fa-eye"></i></span>
            </button>

            <!-- Download Button -->
            <button
              type="button"
              class="button is-small is-light"
              title="Download File"
              :class="{ 'is-loading': isDownloading }"
              :disabled="isDownloading"
              @click="downloadFile"
            >
              <span class="icon"><i class="fas fa-download"></i></span>
            </button>

            <!-- Replace Button (Mode Edit Only) -->
            <button
              v-if="!disabled"
              type="button"
              class="button is-small is-info is-light"
              title="Change File"
              @click="isUploadModalOpen = true"
            >
              <span class="icon"><i class="fas fa-sync-alt"></i></span>
            </button>
          </div>
        </div>

        <!-- Tampilan Empty State (Jika Belum Ada File) -->
        <div
          v-else
          class="file-empty-card"
          :class="{ 'is-disabled': disabled }"
        >
          <div class="empty-text">
            <i class="fas fa-paperclip mr-2 text-grey"></i>
            <span class="has-text-grey">No file uploaded</span>
          </div>
          <button
            v-if="!disabled"
            type="button"
            class="button is-small is-primary is-outlined"
            @click="isUploadModalOpen = true"
          >
            <span class="icon"><i class="fas fa-upload"></i></span>
            <span>Upload File</span>
          </button>
        </div>

        <!-- Validation Error Message -->
        <p v-if="errorMessage" class="help is-danger mt-1">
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
  if (ext === 'pdf') return 'far fa-file-pdf has-text-danger';
  if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext || '')) {
    return 'far fa-file-image has-text-info';
  }
  return 'far fa-file-alt has-text-grey';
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
    `/api/storage/${path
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

<style scoped>
.compact-field {
  margin-bottom: 0.4rem;
}

.compact-label {
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary-900);
  margin-bottom: 0.25rem;
}

/* Card Container for Uploaded State */
.file-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 0.65rem;
  background-color: var(--color-white-100);
  border: 1px solid var(--color-grey-200);
  border-radius: var(--radius-control);
  min-height: 38px;
}

.file-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  overflow: hidden;
}

.file-icon {
  font-size: var(--font-size-h5);
  display: flex;
  align-items: center;
}

.file-details {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.file-name {
  font-size: var(--font-size-b3);
  font-weight: var(--font-weight-medium);
  color: var(--color-grey-700);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 260px;
}

.file-source-tag {
  font-size: var(--font-size-c3);
  color: var(--color-grey-400);
  line-height: 1;
}

.file-actions {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

/* Card Container for Empty State */
.file-empty-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.35rem 0.65rem;
  background-color: var(--color-primary-50);
  border: 1px dashed var(--color-grey-300);
  border-radius: var(--radius-control);
  min-height: 38px;
}

.file-empty-card.is-disabled {
  background-color: var(--color-grey-50);
  border-style: solid;
  border-color: var(--color-grey-200);
}

.empty-text {
  font-size: var(--font-size-b3);
  display: flex;
  align-items: center;
}
</style>
