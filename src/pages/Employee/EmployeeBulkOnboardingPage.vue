<template>
  <section class="space-y-5">
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="font-display text-2xl font-bold tracking-tight text-brand-primary">
          Bulk Onboarding (Migrasi Karyawan)
        </h1>
        <p class="mt-0.5 text-xs text-ink-muted">
          Unggah Excel (.xlsx) atau CSV untuk membuat Personal, Employment, Assignment, Payroll/Bank, dan Akun ESS secara massal dengan validasi staging.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <Button
          color="secondary"
          size="small"
          icon-left="fas fa-file-excel"
          @click="downloadTemplate('xlsx')"
        >
          Template .xlsx
        </Button>
        <Button
          color="secondary"
          size="small"
          icon-left="fas fa-file-csv"
          @click="downloadTemplate('csv')"
        >
          Template .csv
        </Button>
      </div>
    </div>

    <!-- Main Tabs: Workspace vs History -->
    <div class="flex items-center gap-2 border-b border-border pb-2">
      <button
        type="button"
        class="cursor-pointer rounded-lg px-4 py-2 text-xs font-bold transition-colors"
        :class="
          activeTab === 'workspace'
            ? 'bg-brand-primary text-white'
            : 'bg-surface text-ink-secondary hover:bg-surface-subtle'
        "
        @click="activeTab = 'workspace'"
      >
        <i class="fas fa-cloud-upload-alt mr-1.5"></i>
        Workspace Bulk Onboarding
      </button>
      <button
        type="button"
        class="cursor-pointer rounded-lg px-4 py-2 text-xs font-bold transition-colors"
        :class="
          activeTab === 'history'
            ? 'bg-brand-primary text-white'
            : 'bg-surface text-ink-secondary hover:bg-surface-subtle'
        "
        @click="openHistoryTab"
      >
        <i class="fas fa-history mr-1.5"></i>
        Riwayat Migrasi ({{ jobs.length }})
      </button>
    </div>

    <!-- WORKSPACE TAB -->
    <template v-if="activeTab === 'workspace'">
      <!-- 3-Step Indicator -->
      <div class="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-surface p-4 shadow-card sm:grid-cols-3">
        <div
          v-for="s in wizardSteps"
          :key="s.num"
          class="flex items-center gap-3 rounded-xl border px-3.5 py-2.5"
          :class="
            step === s.num
              ? 'border-brand-primary bg-brand-soft/60 text-brand-primary'
              : step > s.num
                ? 'border-semantic-success-border bg-semantic-success-soft/50 text-semantic-success-ink'
                : 'border-border bg-canvas text-ink-muted'
          "
        >
          <span
            class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
            :class="
              step === s.num
                ? 'bg-brand-primary text-white'
                : step > s.num
                  ? 'bg-semantic-success text-white'
                  : 'bg-surface-subtle text-ink-muted'
            "
          >
            <i v-if="step > s.num" class="fas fa-check text-[10px]"></i>
            <span v-else>{{ s.num }}</span>
          </span>
          <div>
            <p class="text-xs font-bold">{{ s.title }}</p>
            <p class="text-[10px] opacity-80">{{ s.desc }}</p>
          </div>
        </div>
      </div>

      <!-- Error Banner -->
      <div
        v-if="errorMessage"
        class="flex items-center justify-between gap-2 rounded-xl border border-semantic-danger-border bg-semantic-danger-soft px-4 py-3 text-xs font-medium text-semantic-danger-ink"
      >
        <div class="flex items-center gap-2">
          <i class="fas fa-exclamation-circle"></i>
          <span>{{ errorMessage }}</span>
        </div>
        <button type="button" class="cursor-pointer opacity-70 hover:opacity-100" @click="errorMessage = ''">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <!-- STEP 1: UPLOAD -->
      <div v-if="step === 1" class="rounded-2xl border border-border bg-surface p-6 shadow-card">
        <div class="mx-auto max-w-xl space-y-4 text-center">
          <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand-action">
            <i class="fas fa-file-upload text-2xl"></i>
          </div>
          <div>
            <h2 class="font-display text-base font-bold text-ink-primary">
              Unggah File Bulk Onboarding (.xlsx / .csv)
            </h2>
            <p class="mt-1 text-xs text-ink-muted">
              Sistem akan memvalidasi format tanggal, duplikasi NIP/username, referensi Company/Position/Grade/Bank, dan kuota karyawan sebelum menyimpan ke database.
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
              @click="handleUpload"
            >
              Unggah &amp; Validasi Staging
            </Button>
          </div>
        </div>
      </div>

      <!-- STEP 2: REVIEW & INLINE FIX -->
      <div v-else-if="step === 2 && currentJob" class="space-y-4">
        <!-- Summary KPI Strip -->
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div class="rounded-xl border border-border bg-surface p-4 shadow-card">
            <p class="text-[11px] font-semibold text-ink-muted">Total Baris</p>
            <p class="mt-1 font-display text-2xl font-extrabold text-brand-primary">
              {{ currentJob.totalRows }}
            </p>
          </div>
          <div class="rounded-xl border border-border bg-surface p-4 shadow-card">
            <p class="text-[11px] font-semibold text-ink-muted">Valid (Siap Commit)</p>
            <p class="mt-1 font-display text-2xl font-extrabold text-semantic-success-ink">
              {{ currentJob.validRows }}
            </p>
          </div>
          <div class="rounded-xl border border-border bg-surface p-4 shadow-card">
            <p class="text-[11px] font-semibold text-ink-muted">Invalid (Perlu Perbaikan)</p>
            <p class="mt-1 font-display text-2xl font-extrabold text-semantic-danger-ink">
              {{ currentJob.invalidRows }}
            </p>
          </div>
          <div class="rounded-xl border border-border bg-surface p-4 shadow-card">
            <label class="block text-[11px] font-semibold text-ink-muted">Password Default ESS</label>
            <input
              v-model="defaultEssPassword"
              type="text"
              class="mt-1 h-8 w-full rounded-lg border border-border bg-canvas px-2.5 text-xs font-medium text-ink-primary"
              placeholder="RocketHR@2026!"
            />
          </div>
        </div>

        <div
          v-if="currentJob.errorSummary"
          class="rounded-xl border border-semantic-warning-border bg-semantic-warning-soft px-4 py-2.5 text-xs font-medium text-semantic-warning-ink"
        >
          <i class="fas fa-exclamation-triangle mr-1.5"></i>
          {{ currentJob.errorSummary }}
        </div>

        <!-- Staged Rows Table -->
        <div class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-xs">
              <thead>
                <tr class="border-b border-border bg-surface-subtle">
                  <th class="px-3 py-3 font-bold text-ink-primary">Baris</th>
                  <th class="px-3 py-3 font-bold text-ink-primary">Status</th>
                  <th class="px-3 py-3 font-bold text-ink-primary">Nama Lengkap</th>
                  <th class="px-3 py-3 font-bold text-ink-primary">NIP / Status</th>
                  <th class="px-3 py-3 font-bold text-ink-primary">Posisi &amp; Grade</th>
                  <th class="px-3 py-3 font-bold text-ink-primary">Bank &amp; ESS</th>
                  <th class="px-3 py-3 font-bold text-ink-primary">Pesan Validasi</th>
                  <th class="px-3 py-3 text-right font-bold text-ink-primary">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border/70">
                <tr v-for="row in currentJob.rows || []" :key="row.id" class="hover:bg-canvas/70">
                  <td class="px-3 py-2.5 font-semibold tabular-nums">#{{ row.rowNumber }}</td>
                  <td class="px-3 py-2.5">
                    <span
                      class="inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold"
                      :class="rowStatusClass(row.status)"
                    >
                      {{ row.status }}
                    </span>
                  </td>
                  <td class="px-3 py-2.5 font-semibold text-ink-primary">
                    {{ row.fullName || '-' }}
                    <p class="text-[10px] font-normal text-ink-muted">{{ row.officeEmail || row.personalEmail || '' }}</p>
                  </td>
                  <td class="px-3 py-2.5">
                    <p>{{ row.employeeNo || '(auto)' }}</p>
                    <p class="text-[10px] text-ink-muted">{{ row.employeeStatus || 'Permanent' }} &bull; {{ row.companyCode || '-' }}</p>
                  </td>
                  <td class="px-3 py-2.5">
                    <p>{{ row.positionCode || '-' }}</p>
                    <p class="text-[10px] text-ink-muted">{{ row.gradeName || '-' }} &bull; {{ row.workLocationCode || '-' }}</p>
                  </td>
                  <td class="px-3 py-2.5">
                    <p>{{ row.bankCode || '-' }} {{ row.bankAccount || '' }}</p>
                    <p class="text-[10px] text-ink-muted">
                      ESS: {{ row.createEssAccount ? (row.essUsername || '(kosong)') : 'Tidak' }}
                    </p>
                  </td>
                  <td class="max-w-[260px] px-3 py-2.5 text-[11px] text-semantic-danger-ink">
                    {{ row.errorMessage || '-' }}
                  </td>
                  <td class="px-3 py-2.5 text-right">
                    <Button
                      v-if="row.status !== 'COMMITTED'"
                      color="secondary"
                      size="small"
                      @click="openEditRow(row)"
                    >
                      Edit
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Action Bar -->
        <div class="flex flex-wrap items-center justify-between gap-2">
          <Button color="secondary" size="small" @click="resetWorkspace">
            Unggah File Baru
          </Button>
          <Button
            color="primary"
            size="small"
            icon-left="fas fa-rocket"
            :loading="committing"
            :disabled="!currentJob.validRows || currentJob.validRows <= 0"
            @click="handleCommit"
          >
            Commit {{ currentJob.validRows }} Baris Valid
          </Button>
        </div>
      </div>

      <!-- STEP 3: SUMMARY -->
      <div v-else-if="step === 3 && currentJob" class="space-y-4">
        <div class="rounded-2xl border border-semantic-success-border bg-semantic-success-soft/50 p-6 text-center shadow-card">
          <i class="fas fa-check-circle text-3xl text-semantic-success-ink"></i>
          <h2 class="mt-2 font-display text-lg font-bold text-ink-primary">
            Bulk Onboarding Selesai
          </h2>
          <p class="mt-1 text-xs text-ink-secondary">
            Berhasil di-commit: <strong>{{ currentJob.committedRows }}</strong> karyawan &bull;
            Gagal/Dilewati: <strong>{{ (currentJob.failedRows || 0) + (currentJob.invalidRows || 0) }}</strong> baris.
          </p>
        </div>

        <div class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-xs">
              <thead>
                <tr class="border-b border-border bg-surface-subtle">
                  <th class="px-4 py-3 font-bold text-ink-primary">Baris</th>
                  <th class="px-4 py-3 font-bold text-ink-primary">Nama</th>
                  <th class="px-4 py-3 font-bold text-ink-primary">Status</th>
                  <th class="px-4 py-3 font-bold text-ink-primary">NIP Dibuat</th>
                  <th class="px-4 py-3 font-bold text-ink-primary">Assignment No</th>
                  <th class="px-4 py-3 font-bold text-ink-primary">Keterangan</th>
                  <th class="px-4 py-3 text-right font-bold text-ink-primary">Detail</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border/70">
                <tr v-for="row in currentJob.rows || []" :key="row.id">
                  <td class="px-4 py-2.5">#{{ row.rowNumber }}</td>
                  <td class="px-4 py-2.5 font-semibold text-ink-primary">{{ row.fullName }}</td>
                  <td class="px-4 py-2.5">
                    <span class="inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold" :class="rowStatusClass(row.status)">
                      {{ row.status }}
                    </span>
                  </td>
                  <td class="px-4 py-2.5 font-semibold">{{ row.createdEmployeeNo || '-' }}</td>
                  <td class="px-4 py-2.5">{{ row.createdAssignmentNo || '-' }}</td>
                  <td class="px-4 py-2.5 text-ink-muted">{{ row.errorMessage || 'Berhasil onboard' }}</td>
                  <td class="px-4 py-2.5 text-right">
                    <Button
                      v-if="row.createdEmployeeId"
                      color="secondary"
                      size="small"
                      @click="router.push(`/employee/${row.createdEmployeeId}`)"
                    >
                      Buka Profil
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="flex items-center justify-between">
          <Button color="secondary" size="small" @click="resetWorkspace">
            Migrasi Batch Baru
          </Button>
          <Button color="primary" size="small" @click="router.push('/employee/list')">
            Lihat Personal List
          </Button>
        </div>
      </div>
    </template>

    <!-- HISTORY TAB -->
    <div v-else class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-xs">
          <thead>
            <tr class="border-b border-border bg-surface-subtle">
              <th class="px-4 py-3 font-bold text-ink-primary">File</th>
              <th class="px-4 py-3 font-bold text-ink-primary">Status</th>
              <th class="px-4 py-3 font-bold text-ink-primary">Total</th>
              <th class="px-4 py-3 font-bold text-ink-primary">Committed</th>
              <th class="px-4 py-3 font-bold text-ink-primary">Invalid / Failed</th>
              <th class="px-4 py-3 text-right font-bold text-ink-primary">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr v-if="jobs.length === 0">
              <td colspan="6" class="px-4 py-10 text-center text-ink-muted">
                Belum ada riwayat bulk onboarding.
              </td>
            </tr>
            <tr v-for="j in jobs" :key="j.id" class="hover:bg-canvas/70">
              <td class="px-4 py-3 font-semibold text-ink-primary">{{ j.fileName }}</td>
              <td class="px-4 py-3">
                <span class="inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold" :class="rowStatusClass(j.status)">
                  {{ j.status }}
                </span>
              </td>
              <td class="px-4 py-3">{{ j.totalRows }}</td>
              <td class="px-4 py-3 text-semantic-success-ink font-semibold">{{ j.committedRows }}</td>
              <td class="px-4 py-3 text-semantic-danger-ink">{{ (j.invalidRows || 0) + (j.failedRows || 0) }}</td>
              <td class="px-4 py-3 text-right">
                <Button color="secondary" size="small" @click="loadJobIntoWorkspace(j.id)">
                  Lihat Detail
                </Button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal: Inline Row Edit -->
    <Teleport to="body">
      <div
        v-if="showEditModal && editingRow"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-primary/35 p-4 backdrop-blur-xs"
        @click.self="showEditModal = false"
      >
        <div class="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-modal">
          <header class="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h2 class="font-display text-base font-bold text-brand-primary">
                Perbaiki Baris #{{ editingRow.rowNumber }}
              </h2>
              <p v-if="editingRow.errorMessage" class="text-[11px] text-semantic-danger-ink">
                {{ editingRow.errorMessage }}
              </p>
            </div>
            <button
              type="button"
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted hover:bg-surface-subtle"
              @click="showEditModal = false"
            >
              <i class="fas fa-times text-sm"></i>
            </button>
          </header>

          <form @submit.prevent="saveRowEdit" class="flex flex-1 flex-col overflow-hidden">
            <div class="grid flex-1 grid-cols-1 gap-3 overflow-y-auto px-5 py-4 sm:grid-cols-2">
              <div>
                <label class="mb-1 block text-[11px] font-semibold text-ink-muted">Full Name *</label>
                <input v-model="editingRow.fullName" type="text" required class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs" />
              </div>
              <div>
                <label class="mb-1 block text-[11px] font-semibold text-ink-muted">Employee No (NIP)</label>
                <input v-model="editingRow.employeeNo" type="text" class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs" />
              </div>
              <div>
                <label class="mb-1 block text-[11px] font-semibold text-ink-muted">Company Code</label>
                <input v-model="editingRow.companyCode" type="text" class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs" />
              </div>
              <div>
                <label class="mb-1 block text-[11px] font-semibold text-ink-muted">Hire Date (YYYY-MM-DD)</label>
                <input v-model="editingRow.hireDate" type="text" class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs" />
              </div>
              <div>
                <label class="mb-1 block text-[11px] font-semibold text-ink-muted">Position Code</label>
                <input v-model="editingRow.positionCode" type="text" class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs" />
              </div>
              <div>
                <label class="mb-1 block text-[11px] font-semibold text-ink-muted">Grade Name</label>
                <input v-model="editingRow.gradeName" type="text" class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs" />
              </div>
              <div>
                <label class="mb-1 block text-[11px] font-semibold text-ink-muted">Work Location Code</label>
                <input v-model="editingRow.workLocationCode" type="text" class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs" />
              </div>
              <div>
                <label class="mb-1 block text-[11px] font-semibold text-ink-muted">Bank Code</label>
                <input v-model="editingRow.bankCode" type="text" class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs" />
              </div>
              <div>
                <label class="mb-1 block text-[11px] font-semibold text-ink-muted">ESS Username</label>
                <input v-model="editingRow.essUsername" type="text" class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs" />
              </div>
              <div class="flex items-center pt-4">
                <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink-primary">
                  <input type="checkbox" v-model="editingRow.createEssAccount" class="accent-brand-primary" />
                  Buat Akun ESS
                </label>
              </div>
            </div>

            <footer class="flex items-center justify-end gap-2 border-t border-border bg-canvas px-5 py-3">
              <Button color="secondary" size="small" @click="showEditModal = false">Batal</Button>
              <Button type="submit" color="primary" size="small" :loading="savingRow">
                Simpan &amp; Validasi Ulang
              </Button>
            </footer>
          </form>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import Button from '@/components/~global/Button.vue';
import type { DefaultResponse } from '@/types/response';

interface BulkRow {
  id: string;
  rowNumber: number;
  status: string;
  errorMessage?: string | null;
  fullName?: string;
  gender?: string;
  birthPlace?: string;
  birthDate?: string;
  religion?: string;
  maritalStatus?: string;
  mobilePhone?: string;
  personalEmail?: string;
  officeEmail?: string;
  nik?: string;
  noKk?: string;
  npwp?: string;
  employeeNo?: string;
  companyCode?: string;
  employeeStatus?: string;
  hireDate?: string;
  contractStart?: string;
  contractEnd?: string;
  probationEnd?: string;
  letterNo?: string;
  positionCode?: string;
  gradeName?: string;
  workLocationCode?: string;
  attendanceGroupCode?: string;
  payrollPeriodCode?: string;
  bankCode?: string;
  bankAccount?: string;
  accountName?: string;
  taxStatus?: string;
  createEssAccount?: boolean;
  essUsername?: string;
  createdEmployeeId?: string;
  createdEmployeeNo?: string;
  createdAssignmentNo?: string;
}

interface BulkJob {
  id: string;
  fileName: string;
  status: string;
  totalRows: number;
  validRows: number;
  invalidRows: number;
  committedRows: number;
  failedRows: number;
  errorSummary?: string | null;
  rows?: BulkRow[];
}

const router = useRouter();
const { notify } = useNotify();

const activeTab = ref<'workspace' | 'history'>('workspace');
const step = ref(1);
const selectedFile = ref<File | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);
const uploading = ref(false);
const committing = ref(false);
const savingRow = ref(false);
const errorMessage = ref('');
const defaultEssPassword = ref('RocketHR@2026!');

const currentJob = ref<BulkJob | null>(null);
const jobs = ref<BulkJob[]>([]);

const showEditModal = ref(false);
const editingRow = ref<BulkRow | null>(null);

const wizardSteps = [
  { num: 1, title: '01 Upload', desc: 'Unggah .xlsx / .csv' },
  { num: 2, title: '02 Validasi & Perbaikan', desc: 'Cek & edit baris invalid' },
  { num: 3, title: '03 Summary', desc: 'Hasil migrasi karyawan' },
];

const onFileSelected = (e: Event) => {
  const input = e.target as HTMLInputElement;
  selectedFile.value = input.files?.[0] ?? null;
};

const downloadTemplate = async (format: 'xlsx' | 'csv') => {
  try {
    const blob = (await api.get(`/api/hcadmin/bulk-onboarding/template?format=${format}`, {
      responseType: 'blob',
    })) as unknown as Blob;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bulk-onboarding-template.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  } catch (err: any) {
    notify({ type: 'error', message: err?.message || 'Gagal mengunduh template.' });
  }
};

const handleUpload = async () => {
  if (!selectedFile.value) return;
  uploading.value = true;
  errorMessage.value = '';
  try {
    const fd = new FormData();
    fd.append('file', selectedFile.value);
    const res = await api.post<any, DefaultResponse<BulkJob>>(
      '/api/hcadmin/bulk-onboarding/upload',
      fd,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    currentJob.value = res?.data ?? null;
    step.value = 2;
    notify({ type: 'success', message: 'File berhasil divalidasi di staging.' });
    await loadJobs();
  } catch (err: any) {
    errorMessage.value = err?.message || 'Gagal mengunggah dan memvalidasi file.';
  } finally {
    uploading.value = false;
  }
};

const openEditRow = (row: BulkRow) => {
  editingRow.value = { ...row };
  showEditModal.value = true;
};

const saveRowEdit = async () => {
  if (!currentJob.value || !editingRow.value) return;
  savingRow.value = true;
  try {
    await api.put(
      `/api/hcadmin/bulk-onboarding/jobs/${currentJob.value.id}/rows/${editingRow.value.id}`,
      editingRow.value
    );
    showEditModal.value = false;
    await loadJobIntoWorkspace(currentJob.value.id, 2);
    notify({ type: 'success', message: 'Baris berhasil diperbaiki & divalidasi ulang.' });
  } catch (err: any) {
    notify({ type: 'error', message: err?.message || 'Gagal menyimpan perbaikan baris.' });
  } finally {
    savingRow.value = false;
  }
};

const handleCommit = async () => {
  if (!currentJob.value) return;
  committing.value = true;
  errorMessage.value = '';
  try {
    const res = await api.post<any, DefaultResponse<BulkJob>>(
      `/api/hcadmin/bulk-onboarding/jobs/${currentJob.value.id}/commit`,
      { defaultEssPassword: defaultEssPassword.value }
    );
    currentJob.value = res?.data ?? null;
    step.value = 3;
    notify({
      type: 'success',
      message: `Bulk onboarding selesai: ${currentJob.value?.committedRows ?? 0} karyawan berhasil dibuat.`,
    });
    await loadJobs();
  } catch (err: any) {
    errorMessage.value = err?.message || 'Gagal melakukan commit bulk onboarding.';
  } finally {
    committing.value = false;
  }
};

const loadJobs = async () => {
  try {
    const res = await api.get<any, DefaultResponse<BulkJob[]>>(
      '/api/hcadmin/bulk-onboarding/jobs'
    );
    jobs.value = res?.data ?? [];
  } catch {
    // ignore background history error
  }
};

const openHistoryTab = async () => {
  activeTab.value = 'history';
  await loadJobs();
};

const loadJobIntoWorkspace = async (jobId: string, forceStep?: number) => {
  const res = await api.get<any, DefaultResponse<BulkJob>>(
    `/api/hcadmin/bulk-onboarding/jobs/${jobId}`
  );
  currentJob.value = res?.data ?? null;
  activeTab.value = 'workspace';
  step.value = forceStep ?? (currentJob.value?.status === 'COMPLETED' ? 3 : 2);
};

const resetWorkspace = () => {
  currentJob.value = null;
  selectedFile.value = null;
  if (fileInputRef.value) fileInputRef.value.value = '';
  step.value = 1;
};

const rowStatusClass = (status: string) => {
  if (status === 'VALID' || status === 'COMMITTED' || status === 'COMPLETED') {
    return 'bg-semantic-success-soft text-semantic-success-ink';
  }
  if (status === 'INVALID' || status === 'FAILED') {
    return 'bg-semantic-danger-soft text-semantic-danger-ink';
  }
  return 'bg-brand-soft text-brand-action';
};

onMounted(() => {
  loadJobs();
});
</script>
