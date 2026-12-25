<template>
  <section class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-display text-lg font-bold text-ink-primary">
          Document Vault
        </h2>
        <p class="text-xs text-ink-muted">
          Arsip digital dokumen karyawan (KTP, NPWP, KK, Ijazah, Kontrak PKWT/PKWTT, SP) beserta status masa berlaku.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <Button
          color="secondary"
          size="small"
          icon-left="fas fa-sync-alt"
          :loading="loading"
          @click="loadDocuments"
        >
          Refresh
        </Button>
        <Button
          color="primary"
          size="small"
          icon-left="fas fa-cloud-upload-alt"
          @click="openUploadModal"
        >
          Upload Dokumen
        </Button>
      </div>
    </div>

    <div
      v-if="loading"
      class="flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface py-12 text-ink-muted shadow-card"
    >
      <i class="fas fa-circle-notch fa-spin text-xl text-brand-primary"></i>
      <span class="text-xs">Memuat arsip dokumen...</span>
    </div>

    <EmptyState
      v-else-if="documents.length === 0"
      title="Belum Ada Dokumen"
      description="Klik Upload Dokumen untuk menyimpan arsip KTP, NPWP, Ijazah, atau Kontrak karyawan."
    />

    <div v-else class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle">
              <th class="px-4 py-3 text-xs font-bold text-ink-primary">Kategori</th>
              <th class="px-4 py-3 text-xs font-bold text-ink-primary">Judul &amp; File</th>
              <th class="px-4 py-3 text-xs font-bold text-ink-primary">No. Dokumen</th>
              <th class="px-4 py-3 text-xs font-bold text-ink-primary">Berlaku s/d</th>
              <th class="px-4 py-3 text-right text-xs font-bold text-ink-primary">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr v-for="doc in documents" :key="doc.id" class="hover:bg-canvas/70">
              <td class="px-4 py-3">
                <span class="inline-flex rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-bold text-brand-action">
                  {{ doc.category }}
                </span>
              </td>
              <td class="px-4 py-3">
                <p class="font-semibold text-ink-primary">{{ doc.title }}</p>
                <p class="text-[11px] text-ink-muted">
                  {{ doc.fileName }} &bull; {{ formatSize(doc.fileSize) }}
                </p>
              </td>
              <td class="px-4 py-3 text-xs text-ink-secondary">
                {{ doc.documentNo || '-' }}
              </td>
              <td class="px-4 py-3 text-xs">
                <span v-if="!doc.expiryDate" class="text-ink-muted">Seumur Hidup / -</span>
                <span
                  v-else
                  class="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold"
                  :class="expiryClass(doc.expiryDate)"
                >
                  {{ formatDate(doc.expiryDate) }}
                </span>
              </td>
              <td class="px-4 py-3 text-right">
                <div class="inline-flex items-center gap-1.5">
                  <Button
                    color="secondary"
                    size="small"
                    icon-left="fas fa-download"
                    @click="downloadDoc(doc)"
                  >
                    Unduh
                  </Button>
                  <Button
                    color="danger"
                    light
                    size="small"
                    icon-left="fas fa-trash"
                    @click="deleteDoc(doc)"
                  >
                    Hapus
                  </Button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Upload Dokumen -->
    <Teleport to="body">
      <div
        v-if="showModal"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-primary/35 p-4 backdrop-blur-xs"
        @click.self="showModal = false"
      >
        <div class="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-surface shadow-modal">
          <header class="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h2 class="font-display text-base font-bold text-brand-primary">
                Upload Dokumen Karyawan
              </h2>
              <p class="text-xs text-ink-muted">
                Format didukung: PDF, JPG, PNG, WEBP, DOC/DOCX (maks. 5 MB)
              </p>
            </div>
            <button
              type="button"
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted hover:bg-surface-subtle"
              @click="showModal = false"
            >
              <i class="fas fa-times text-sm"></i>
            </button>
          </header>

          <form @submit.prevent="submitUpload" class="space-y-4 px-5 py-4">
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label class="mb-1 block text-xs font-semibold text-ink-muted">Kategori *</label>
                <select
                  v-model="uploadForm.category"
                  class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-xs font-medium text-ink-primary"
                >
                  <option value="KTP">KTP</option>
                  <option value="NPWP">NPWP</option>
                  <option value="KK">Kartu Keluarga (KK)</option>
                  <option value="IJAZAH">Ijazah / Transkrip</option>
                  <option value="KONTRAK">Kontrak (PKWT / PKWTT)</option>
                  <option value="SP">Surat Peringatan (SP)</option>
                  <option value="SERTIFIKAT">Sertifikat</option>
                  <option value="OTHER">Lainnya</option>
                </select>
              </div>
              <div>
                <label class="mb-1 block text-xs font-semibold text-ink-muted">No. Dokumen</label>
                <input
                  v-model="uploadForm.documentNo"
                  type="text"
                  class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-xs text-ink-primary"
                  placeholder="Contoh: 3273011506940001"
                />
              </div>
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-ink-muted">Judul Dokumen *</label>
              <input
                v-model="uploadForm.title"
                type="text"
                required
                class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-xs text-ink-primary"
                placeholder="Contoh: Scan KTP Bagas Mahendra"
              />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="mb-1 block text-xs font-semibold text-ink-muted">Tanggal Terbit</label>
                <input
                  v-model="uploadForm.issueDate"
                  type="date"
                  class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-xs text-ink-primary"
                />
              </div>
              <div>
                <label class="mb-1 block text-xs font-semibold text-ink-muted">Berlaku s/d (Opsional)</label>
                <input
                  v-model="uploadForm.expiryDate"
                  type="date"
                  class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-xs text-ink-primary"
                />
              </div>
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-ink-muted">Pilih File *</label>
              <input
                type="file"
                required
                accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx"
                class="block w-full rounded-lg border border-border bg-canvas px-3 py-2 text-xs text-ink-primary"
                @change="onFileChange"
              />
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-ink-muted">Catatan</label>
              <textarea
                v-model="uploadForm.notes"
                rows="2"
                class="w-full rounded-lg border border-border bg-surface p-2.5 text-xs text-ink-primary"
                placeholder="Catatan tambahan..."
              ></textarea>
            </div>

            <footer class="flex items-center justify-end gap-2 border-t border-border pt-3">
              <Button color="secondary" size="small" @click="showModal = false">
                Batal
              </Button>
              <Button type="submit" color="primary" size="small" :loading="uploading">
                Upload &amp; Simpan
              </Button>
            </footer>
          </form>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useDateFormat } from '@/composables/useDateFormat';
import Button from '@/components/~global/Button.vue';
import EmptyState from '@/components/~global/error/EmptyState.vue';
import type { DefaultResponse } from '@/types/response';

interface EmployeeDocument {
  id: string;
  employeeId: string;
  category: string;
  title: string;
  documentNo?: string;
  fileName: string;
  fileUrl: string;
  fileSize?: number;
  contentType?: string;
  issueDate?: string;
  expiryDate?: string;
  notes?: string;
  status?: string;
}

const route = useRoute();
const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const uploading = ref(false);
const showModal = ref(false);
const documents = ref<EmployeeDocument[]>([]);
const selectedFile = ref<File | null>(null);

const uploadForm = reactive({
  category: 'KTP',
  title: '',
  documentNo: '',
  issueDate: '',
  expiryDate: '',
  notes: '',
});

const loadDocuments = async () => {
  const employeeId = route.params.id as string;
  if (!employeeId) return;
  loading.value = true;
  try {
    const res = await api.get<any, DefaultResponse<EmployeeDocument[]>>(
      `/api/hcadmin/employee-documents?employeeId=${employeeId}`
    );
    documents.value = res?.data ?? [];
  } finally {
    loading.value = false;
  }
};

const openUploadModal = () => {
  uploadForm.category = 'KTP';
  uploadForm.title = '';
  uploadForm.documentNo = '';
  uploadForm.issueDate = '';
  uploadForm.expiryDate = '';
  uploadForm.notes = '';
  selectedFile.value = null;
  showModal.value = true;
};

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  selectedFile.value = target.files?.[0] ?? null;
};

const submitUpload = async () => {
  const employeeId = route.params.id as string;
  if (!employeeId || !selectedFile.value) return;

  uploading.value = true;
  try {
    const fd = new FormData();
    fd.append('employeeId', employeeId);
    fd.append('category', uploadForm.category);
    fd.append('title', uploadForm.title.trim());
    if (uploadForm.documentNo.trim()) fd.append('documentNo', uploadForm.documentNo.trim());
    if (uploadForm.issueDate) fd.append('issueDate', uploadForm.issueDate);
    if (uploadForm.expiryDate) fd.append('expiryDate', uploadForm.expiryDate);
    if (uploadForm.notes.trim()) fd.append('notes', uploadForm.notes.trim());
    fd.append('file', selectedFile.value);

    await api.post('/api/hcadmin/employee-documents', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    showModal.value = false;
    notify({ type: 'success', message: 'Dokumen berhasil diunggah.' });
    await loadDocuments();
  } catch (err: any) {
    notify({ type: 'error', message: err?.message || 'Gagal mengunggah dokumen.' });
  } finally {
    uploading.value = false;
  }
};

const downloadDoc = async (doc: EmployeeDocument) => {
  try {
    const blob = (await api.get(`/api/hcadmin/employee-documents/${doc.id}/download`, {
      responseType: 'blob',
    })) as unknown as Blob;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = doc.fileName;
    a.click();
    URL.revokeObjectURL(url);
  } catch (err: any) {
    notify({ type: 'error', message: err?.message || 'Gagal mengunduh dokumen.' });
  }
};

const deleteDoc = async (doc: EmployeeDocument) => {
  const ok = await confirm({
    title: 'Hapus Dokumen',
    message: `Hapus dokumen "${doc.title}"?`,
    confirmText: 'Ya, Hapus',
    cancelText: 'Batal',
    type: 'is-danger',
  });
  if (!ok) return;

  try {
    await api.delete(`/api/hcadmin/employee-documents/${doc.id}`);
    notify({ type: 'success', message: 'Dokumen berhasil dihapus.' });
    await loadDocuments();
  } catch (err: any) {
    notify({ type: 'error', message: err?.message || 'Gagal menghapus dokumen.' });
  }
};

const formatDate = (val?: string) => (val ? useDateFormat(val, 'DD MMM YYYY') : '-');

const formatSize = (bytes?: number) => {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const expiryClass = (dateStr: string) => {
  const diffDays = Math.ceil((new Date(dateStr).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return 'bg-semantic-danger-soft text-semantic-danger-ink';
  if (diffDays <= 60) return 'bg-semantic-warning-soft text-semantic-warning-ink';
  return 'bg-semantic-success-soft text-semantic-success-ink';
};

onMounted(() => {
  loadDocuments();
});
</script>
