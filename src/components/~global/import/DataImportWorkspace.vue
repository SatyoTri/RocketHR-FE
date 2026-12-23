<template>
  <section class="flex w-full flex-col">
    <!-- Top Page Header -->
    <header
      class="mb-5 flex flex-wrap items-start justify-between gap-4"
    >
      <div class="flex flex-col gap-1">
        <h1 class="text-xl font-semibold tracking-tight text-ink-primary">
          {{ title }}
        </h1>
        <p v-if="subtitle" class="text-sm text-ink-muted">{{ subtitle }}</p>
      </div>

      <div class="flex items-center gap-2">
        <slot name="header-actions" />

        <div ref="templateDropdownRef" class="relative">
          <Button
            color="secondary"
            size="small"
            :icon-left-component="Download"
            :icon-right-component="NavArrowDown"
            :loading="importStore.loadingStates.downloadingTemplate"
            :disabled="importStore.loadingStates.downloadingTemplate"
            @click="toggleTemplateMenu"
          >
            Download Template
          </Button>

          <div
            v-if="isTemplateMenuOpen"
            class="absolute top-[calc(100%+6px)] right-0 z-40 min-w-[200px] rounded-xl border border-border bg-surface p-1.5 shadow-popover"
            role="menu"
          >
            <div
              v-if="enableModeSelection"
              class="mb-1 border-b border-border px-2.5 py-1.5 text-xs text-ink-muted"
            >
              Template Mode:
              <strong class="font-semibold text-ink-primary">{{
                selectedMode
              }}</strong>
            </div>
            <button
              type="button"
              class="flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm font-medium text-ink-primary transition-colors hover:bg-surface-subtle"
              role="menuitem"
              @click="handleDownloadTemplate('xlsx')"
            >
              <Download :width="15" :height="15" class="text-brand-primary" />
              <span>Excel (.xlsx)</span>
            </button>
            <button
              type="button"
              class="flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm font-medium text-ink-primary transition-colors hover:bg-surface-subtle"
              role="menuitem"
              @click="handleDownloadTemplate('csv')"
            >
              <Download :width="15" :height="15" class="text-brand-primary" />
              <span>CSV (.csv)</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Workspace / History Tabs -->
    <div
      class="mb-4 flex items-center gap-6 border-b border-border"
      role="tablist"
    >
      <button
        type="button"
        role="tab"
        class="relative inline-flex cursor-pointer items-center gap-2 pb-3 text-sm transition-colors"
        :class="
          activeTab === 'workspace'
            ? 'font-semibold text-brand-primary'
            : 'font-medium text-ink-muted hover:text-ink-primary'
        "
        :aria-selected="activeTab === 'workspace'"
        @click="switchTab('workspace')"
      >
        <UploadDataWindow :width="17" :height="17" />
        <span>Import Workspace</span>
        <span
          v-if="activeTab === 'workspace'"
          class="absolute right-0 -bottom-px left-0 h-0.5 rounded-t-full bg-brand-primary"
        ></span>
      </button>

      <button
        type="button"
        role="tab"
        class="relative inline-flex cursor-pointer items-center gap-2 pb-3 text-sm transition-colors"
        :class="
          activeTab === 'history'
            ? 'font-semibold text-brand-primary'
            : 'font-medium text-ink-muted hover:text-ink-primary'
        "
        :aria-selected="activeTab === 'history'"
        @click="switchTab('history')"
      >
        <ClockRotateRight :width="17" :height="17" />
        <span>Import History</span>
        <span
          v-if="activeTab === 'history'"
          class="absolute right-0 -bottom-px left-0 h-0.5 rounded-t-full bg-brand-primary"
        ></span>
      </button>
    </div>

    <!-- Tab 1: Import Workspace -->
    <div v-if="activeTab === 'workspace'" class="w-full">
      <ImportStepper
        :current-step="currentStep"
        :steps="steps"
        :clickable-steps="clickableSteps"
        @select="handleStepperSelect"
      />

      <!-- Step 01: Upload -->
      <ImportUploadStep
        v-if="currentStep === 1"
        ref="uploadStepRef"
        :info-title="infoTitle"
        :info-description="infoDescription"
        :staging-notice-title="stagingNoticeTitle"
        :upload-title="uploadTitle"
        :upload-subtitle="uploadSubtitle"
        :accepted-extensions="acceptedExtensions"
        :max-file-size-mb="maxFileSizeMb"
        :uploading="importStore.loadingStates.uploading"
        :error-message="importStore.requestError"
        :enable-mode-selection="enableModeSelection"
        :mode="selectedMode"
        @update:mode="selectedMode = $event"
        @upload="handleUploadFile"
        @clear-error="importStore.clearRequestError()"
      >
        <template v-if="$slots['info-extra']" #info-extra>
          <slot name="info-extra" />
        </template>
        <template v-if="$slots['staging-notice']" #staging-notice>
          <slot name="staging-notice" />
        </template>
      </ImportUploadStep>

      <!-- Step 02: Perbaikan / Staging Review -->
      <ImportStagingStep
        v-else-if="currentStep === 2"
        ref="stagingStepRef"
        v-model:filter-mode="filterMode"
        v-model:search-text="searchText"
        v-model:pagination="pagination"
        :summary-counts="importStore.summaryCounts"
        :job-status="importStore.currentJob?.status ?? null"
        :file-name="importStore.currentJob?.fileName ?? null"
        :import-mode="importStore.currentJob?.mode ?? null"
        :rows="importStore.stagingRows"
        :table-data="stagingTableData"
        :loading-rows="importStore.loadingStates.loadingRows"
        :updating-row-id="importStore.loadingStates.updatingRowId"
        :confirming="importStore.loadingStates.confirming"
        :can-confirm-import="importStore.canConfirmImport"
        :request-error="importStore.requestError"
        :columns="columns"
        :column-order="columnOrder"
        @request="handleStagingTableRequest"
        @search="refreshStagingRows"
        @refresh="refreshStagingRows"
        @save-row="handleSaveRow"
        @cancel="handleCancelStaging"
        @confirm="handleConfirmImport"
      >
        <template
          v-for="slotName in cellSlotNames"
          :key="slotName"
          v-slot:[slotName]="slotProps"
        >
          <slot :name="slotName" v-bind="slotProps" />
        </template>
      </ImportStagingStep>

      <!-- Step 03: Summary & Progress -->
      <ImportSummaryStep
        v-else
        :status="importStore.currentJob?.status ?? null"
        :summary-counts="importStore.summaryCounts"
        :progress="importStore.currentProgress"
        :file-name="importStore.currentJob?.fileName ?? null"
        @cancel="handleCancelProcessing"
        @start-new="handleStartNewImport"
        @view-history="switchTab('history')"
        @review-failed="handleReviewFailedRows"
      />
    </div>

    <!-- Tab 2: Import History -->
    <div v-else class="w-full">
      <ImportHistoryTab
        ref="historyTabRef"
        v-model:pagination="historyPagination"
        :table-data="historyTableData"
        :loading-history="importStore.loadingStates.loadingHistory"
        :loading-detail="importStore.loadingStates.loadingHistoryDetail"
        :resuming-job-id="importStore.loadingStates.resumingJobId"
        :downloading-report="importStore.loadingStates.downloadingReport"
        :selected-detail="importStore.selectedHistoryDetail"
        :columns="columns"
        @request="handleHistoryTableRequest"
        @refresh="refreshHistory"
        @resume="handleResumeHistoryJob"
        @view-detail="handleViewHistoryDetail"
        @close-detail="importStore.clearHistoryDetail()"
        @download-report="handleDownloadReport"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
} from 'vue';
import {
  ClockRotateRight,
  Download,
  NavArrowDown,
  UploadDataWindow,
} from '@iconoir/vue';
import Button from '@/components/~global/Button.vue';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import { importService } from '@/services/import/import.service';
import { useImportStore } from '@/stores/import/import-store';
import type {
  ImportHistoryItem,
  ImportMode,
  ImportReportType,
  ImportRowData,
  ImportTemplateFormat,
  StagingRow,
  StagingRowStatus,
} from '@/types/import/import.types';
import type {
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import ImportHistoryTab from './ImportHistoryTab.vue';
import ImportStagingStep from './ImportStagingStep.vue';
import ImportStepper from './ImportStepper.vue';
import ImportSummaryStep from './ImportSummaryStep.vue';
import ImportUploadStep from './ImportUploadStep.vue';
import {
  DEFAULT_IMPORT_STEPS,
  type ImportColumnConfig,
  type ImportStepItem,
  type ImportWizardStep,
  type StagingFilterMode,
} from './types';

const props = withDefaults(
  defineProps<{
    moduleName: string;
    title: string;
    subtitle?: string;
    infoTitle?: string;
    infoDescription: string;
    stagingNoticeTitle?: string;
    uploadTitle?: string;
    uploadSubtitle?: string;
    acceptedExtensions?: string[];
    maxFileSizeMb?: number;
    enableModeSelection?: boolean;
    defaultMode?: ImportMode;
    columns?: Record<string, ImportColumnConfig>;
    columnOrder?: string[];
    confirmDialogTitle?: string;
    confirmDialogMessage?: string;
    templateFilePrefix?: string;
    steps?: ImportStepItem[];
  }>(),
  {
    subtitle: 'Upload a spreadsheet and monitor each row.',
    infoTitle: 'Apa yang akan kamu import?',
    stagingNoticeTitle: 'Aman dengan Mode Staging',
    uploadTitle: 'Unggah File ke Staging Area',
    uploadSubtitle: '',
    acceptedExtensions: () => ['.xlsx', '.xls', '.csv'],
    maxFileSizeMb: 10,
    enableModeSelection: true,
    defaultMode: 'INSERT',
    columns: undefined,
    columnOrder: undefined,
    confirmDialogTitle: 'Confirm & Import to Database',
    confirmDialogMessage:
      'Semua baris pada staging sudah valid. Lanjutkan proses import data ke database?',
    templateFilePrefix: '',
    steps: () => DEFAULT_IMPORT_STEPS,
  }
);

const emit = defineEmits<{
  uploaded: [jobId: string];
  confirmed: [jobId: string];
  completed: [jobId: string];
}>();

const slots = useSlots();
const { notify } = useNotify();
const { confirm } = useConfirmDialog();
const importStore = useImportStore();

const activeTab = ref<'workspace' | 'history'>('workspace');
const currentStep = ref<ImportWizardStep>(1);
const isTemplateMenuOpen = ref(false);
const templateDropdownRef = ref<HTMLElement | null>(null);
const uploadStepRef = ref<{ clearFile(): void } | null>(null);
const stagingStepRef = ref<{
  requestServerInteraction(): void;
  cancelEdit(): void;
} | null>(null);
const historyTabRef = ref<{ requestServerInteraction(): void } | null>(null);

const filterMode = ref<StagingFilterMode>('ERROR');
const searchText = ref('');
const searchQuery = ref('');

const pagination = ref<PaginationDto>({
  sortBy: 'rowNumber',
  descending: false,
  page: 1,
  rowsPerPage: 10,
});

const historyPagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const selectedMode = computed<ImportMode>({
  get: () => importStore.importMode,
  set: (mode) => {
    importStore.importMode = mode;
  },
});

const cellSlotNames = computed(() =>
  Object.keys(slots).filter((name) => name.startsWith('cell-'))
);

const clickableSteps = computed<ImportWizardStep[]>(() => {
  if (currentStep.value === 2 && importStore.currentJob?.status === 'PENDING') {
    return [1];
  }
  return [];
});

const stagingTableData = computed<PageDto<StagingRow>>(() => ({
  content: importStore.stagingPage.rows,
  pageNumber: importStore.stagingPage.page,
  pageSize: importStore.stagingPage.limit,
  totalElements: importStore.stagingPage.totalElements,
  totalPages: importStore.stagingPage.totalPages,
  last:
    importStore.stagingPage.page >= importStore.stagingPage.totalPages ||
    importStore.stagingPage.totalPages === 0,
}));

const historyTableData = computed<PageDto<ImportHistoryItem>>(() => ({
  content: importStore.importHistory.rows,
  pageNumber: importStore.importHistory.page,
  pageSize: importStore.importHistory.limit,
  totalElements: importStore.importHistory.totalElements,
  totalPages: importStore.importHistory.totalPages,
  last:
    importStore.importHistory.page >= importStore.importHistory.totalPages ||
    importStore.importHistory.totalPages === 0,
}));

let skipNextFilterWatch = false;

watch(filterMode, () => {
  if (skipNextFilterWatch) {
    skipNextFilterWatch = false;
    return;
  }
  if (currentStep.value !== 2 || !importStore.currentJobId) return;
  pagination.value.page = 1;
  void loadStagingRows();
});

function syncInitialJobState(): void {
  if (
    importStore.currentJob &&
    importStore.currentJob.moduleName !== props.moduleName
  ) {
    importStore.clearCurrentJob();
  }

  importStore.importMode = props.defaultMode;

  if (!importStore.currentJobId || !importStore.currentJob) {
    currentStep.value = 1;
    return;
  }

  const status = importStore.currentJob.status;
  if (status === 'PENDING') {
    currentStep.value = 2;
    filterMode.value = importStore.summaryCounts.errorCount > 0 ? 'ERROR' : 'ALL';
    void loadStagingRows();
  } else {
    currentStep.value = 3;
    if (status === 'PROCESSING') {
      startProgressPolling();
    }
  }
}

function toggleTemplateMenu(): void {
  isTemplateMenuOpen.value = !isTemplateMenuOpen.value;
}

function handleOutsideClick(event: MouseEvent): void {
  const target = event.target as Node;
  if (
    isTemplateMenuOpen.value &&
    templateDropdownRef.value &&
    !templateDropdownRef.value.contains(target)
  ) {
    isTemplateMenuOpen.value = false;
  }
}

function switchTab(tab: 'workspace' | 'history'): void {
  activeTab.value = tab;
  if (tab === 'history') {
    historyPagination.value.page = 1;
    void loadImportHistory();
  }
}

async function handleDownloadTemplate(
  format: ImportTemplateFormat
): Promise<void> {
  isTemplateMenuOpen.value = false;
  try {
    const blob = await importStore.downloadTemplate(props.moduleName, format);
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const prefix = props.templateFilePrefix || `Template_Import_${props.moduleName}`;
    link.href = objectUrl;
    link.download = `${prefix}_${selectedMode.value}.${format}`;
    link.click();
    URL.revokeObjectURL(objectUrl);
  } catch (error) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Gagal mengunduh template import.',
    });
  }
}

async function handleUploadFile(file: File): Promise<void> {
  try {
    const result = await importStore.uploadToStaging(props.moduleName, file);
    searchText.value = '';
    searchQuery.value = '';
    pagination.value.page = 1;
    const nextFilter: StagingFilterMode =
      result.summary.errorCount > 0 ? 'ERROR' : 'ALL';
    if (filterMode.value !== nextFilter) {
      skipNextFilterWatch = true;
      filterMode.value = nextFilter;
    }
    currentStep.value = 2;
    await loadStagingRows();
    emit('uploaded', result.jobId);
    notify({
      type: 'success',
      message: `${file.name} berhasil diunggah ke staging untuk validasi.`,
    });
  } catch (error) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Gagal mengunggah file ke staging.',
    });
  }
}

function resolveStatusFilter(): StagingRowStatus | null {
  if (filterMode.value === 'ERROR') return 'ERROR';
  if (filterMode.value === 'VALID') return 'VALID';
  return null;
}

async function loadStagingRows(): Promise<void> {
  const jobId = importStore.currentJobId;
  if (!jobId) return;

  try {
    await importStore.getStagingRows(jobId, {
      page: pagination.value.page,
      limit: pagination.value.rowsPerPage,
      statusFilter: resolveStatusFilter(),
      search: searchQuery.value || undefined,
    });
  } catch (error) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Gagal memuat data staging.',
    });
  }
}

function handleStagingTableRequest(request: TableRequestDto): void {
  pagination.value = request.pagination;
  void loadStagingRows();
}

function refreshStagingRows(): void {
  searchQuery.value = searchText.value.trim();
  pagination.value.page = 1;
  stagingStepRef.value?.requestServerInteraction();
  if (!stagingStepRef.value) void loadStagingRows();
}

async function handleSaveRow(payload: {
  row: StagingRow;
  data: ImportRowData;
  onDone: (updatedRow: StagingRow) => void;
}): Promise<void> {
  const jobId = importStore.currentJobId;
  if (!jobId) return;

  try {
    const result = await importStore.updateStagingRow(
      jobId,
      payload.row.rowId,
      payload.data
    );
    payload.onDone(result.row);

    if (result.row.status === 'VALID') {
      notify({
        type: 'success',
        message: `Baris ${result.row.rowNumber} valid setelah validasi ulang.`,
      });
      if (filterMode.value === 'ERROR') {
        await loadStagingRows();
      }
    } else {
      notify({
        type: 'warning',
        message: `Baris ${result.row.rowNumber} masih memiliki error validasi.`,
      });
    }
  } catch (error) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Gagal memperbarui baris staging.',
    });
  }
}

async function handleStepperSelect(step: ImportWizardStep): Promise<void> {
  if (step === 1 && currentStep.value === 2) {
    await handleCancelStaging();
  }
}

async function handleCancelStaging(): Promise<void> {
  const accepted = await confirm({
    title: 'Batalkan Staging?',
    message:
      'Data di staging area saat ini akan dibatalkan dan Anda akan kembali ke langkah unggah file.',
    confirmText: 'Ya, Batalkan',
    cancelText: 'Tetap di Sini',
    type: 'is-warning',
  });
  if (accepted !== true) return;

  stopProgressPolling();
  const jobId = importStore.currentJobId;
  if (jobId) {
    try {
      await importStore.cancelImport(jobId);
    } catch {
      // Allow user to return to upload even if job was already finalized
    }
  }
  importStore.clearCurrentJob();
  uploadStepRef.value?.clearFile();
  currentStep.value = 1;
}

async function handleConfirmImport(): Promise<void> {
  const jobId = importStore.currentJobId;
  if (!jobId || !importStore.canConfirmImport) return;

  const accepted = await confirm({
    title: props.confirmDialogTitle,
    message: props.confirmDialogMessage,
    confirmText: 'Confirm & Import',
    cancelText: 'Periksa Kembali',
    type: 'is-success',
  });
  if (accepted !== true || importStore.loadingStates.confirming) return;

  try {
    const result = await importStore.confirmImport(jobId);
    emit('confirmed', jobId);

    const hasConfirmFailures =
      result.status === 'FAILED' ||
      (result.status === 'COMPLETED' && result.summary.failedCount > 0);

    if (hasConfirmFailures) {
      pagination.value.page = 1;
      if (filterMode.value !== 'ERROR') {
        skipNextFilterWatch = true;
        filterMode.value = 'ERROR';
      }
      currentStep.value = 2;
      await loadStagingRows();
      const partialNote =
        result.summary.successCount > 0
          ? ` (${result.summary.successCount} baris berhasil disimpan).`
          : '.';
      notify({
        type: 'warning',
        message: `${result.summary.failedCount} baris gagal saat confirm${partialNote} Periksa pesan error, perbaiki data, lalu klik Retry Confirm.`,
      });
      return;
    }

    currentStep.value = 3;
    notify({
      type: 'success',
      message: result.message || 'Proses import ke database telah selesai.',
    });

    if (result.status === 'PENDING' || result.status === 'PROCESSING') {
      startProgressPolling();
    } else if (result.status === 'COMPLETED') {
      emit('completed', jobId);
    }
  } catch (error) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Gagal mengonfirmasi proses import. Silakan periksa error dan coba Retry.',
    });
    await loadStagingRows();
  }
}

async function handleCancelProcessing(): Promise<void> {
  const accepted = await confirm({
    title: 'Batalkan Import?',
    message:
      'Baris yang belum diproses oleh worker akan dibatalkan. Baris yang sudah tersimpan ke database tetap tercatat di Import History.',
    confirmText: 'Ya, Batalkan Import',
    cancelText: 'Tetap Pantau',
    type: 'is-warning',
  });
  if (accepted !== true) return;

  stopProgressPolling();
  const jobId = importStore.currentJobId;
  if (jobId) {
    try {
      await importStore.cancelImport(jobId);
      notify({
        type: 'warning',
        message: 'Proses import dibatalkan.',
      });
    } catch (error) {
      notify({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Gagal membatalkan proses import.',
      });
    }
  }
  importStore.clearCurrentJob();
  currentStep.value = 1;
}

function handleStartNewImport(): void {
  stopProgressPolling();
  importStore.clearCurrentJob();
  uploadStepRef.value?.clearFile();
  currentStep.value = 1;
}

async function handleReviewFailedRows(): Promise<void> {
  if (!importStore.currentJobId) return;
  stopProgressPolling();
  searchText.value = '';
  searchQuery.value = '';
  pagination.value.page = 1;
  if (filterMode.value !== 'ERROR') {
    skipNextFilterWatch = true;
    filterMode.value = 'ERROR';
  }
  currentStep.value = 2;
  await loadStagingRows();
}

let progressStream: { close: () => void } | null = null;
let progressTimer: ReturnType<typeof setInterval> | undefined;
let isRefreshingProgress = false;

function isTerminalStatus(status: string | null | undefined): boolean {
  return (
    status === 'COMPLETED' || status === 'FAILED' || status === 'CANCELLED'
  );
}

async function refreshProgress(): Promise<void> {
  const jobId = importStore.currentJobId;
  if (!jobId || isRefreshingProgress) return;

  isRefreshingProgress = true;
  try {
    const progress = await importStore.refreshImportProgress(jobId);
    if (isTerminalStatus(progress.status)) {
      stopProgressPolling();
      if (progress.status === 'COMPLETED') {
        emit('completed', jobId);
      }
    }
  } catch (error) {
    stopProgressPolling();
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Gagal memperbarui progres import.',
    });
  } finally {
    isRefreshingProgress = false;
  }
}

function startFallbackPolling(): void {
  if (progressTimer) return;
  void refreshProgress();
  progressTimer = setInterval(() => {
    void refreshProgress();
  }, 1500);
}

function startProgressPolling(): void {
  stopProgressPolling();
  const jobId = importStore.currentJobId;
  if (!jobId) return;

  progressStream = importService.streamImportProgress(jobId, {
    onProgress: (progress) => {
      importStore.applyImportProgress(progress);
      if (isTerminalStatus(progress.status)) {
        stopProgressPolling();
        if (progress.status === 'COMPLETED') {
          emit('completed', jobId);
        }
      }
    },
    onError: () => {
      progressStream = null;
      if (!isTerminalStatus(importStore.currentJob?.status)) {
        startFallbackPolling();
      }
    },
    onComplete: () => {
      progressStream = null;
      if (!isTerminalStatus(importStore.currentJob?.status)) {
        startFallbackPolling();
      }
    },
  });
}

function stopProgressPolling(): void {
  if (progressStream) {
    progressStream.close();
    progressStream = null;
  }
  if (progressTimer) clearInterval(progressTimer);
  progressTimer = undefined;
}

async function loadImportHistory(): Promise<void> {
  try {
    await importStore.getImportHistory(props.moduleName, {
      page: historyPagination.value.page,
      limit: historyPagination.value.rowsPerPage,
    });
  } catch (error) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Gagal memuat riwayat import.',
    });
  }
}

function handleHistoryTableRequest(request: TableRequestDto): void {
  historyPagination.value = request.pagination;
  void loadImportHistory();
}

function refreshHistory(): void {
  historyPagination.value.page = 1;
  historyTabRef.value?.requestServerInteraction();
  if (!historyTabRef.value) void loadImportHistory();
}

async function handleViewHistoryDetail(item: ImportHistoryItem): Promise<void> {
  try {
    await importStore.getImportHistoryDetail(item.jobId);
  } catch (error) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Gagal memuat detail riwayat import.',
    });
  }
}

async function handleResumeHistoryJob(item: ImportHistoryItem): Promise<void> {
  if (importStore.loadingStates.resumingJobId) return;

  stopProgressPolling();
  try {
    const progress = await importStore.resumeJob(item);
    importStore.clearHistoryDetail();

    const hasRetryableErrors =
      progress.status === 'FAILED' ||
      (progress.status === 'COMPLETED' && progress.summary.failedCount > 0);

    if (progress.status === 'PENDING' || hasRetryableErrors) {
      searchText.value = '';
      searchQuery.value = '';
      pagination.value.page = 1;
      const nextFilter: StagingFilterMode =
        progress.summary.errorCount > 0 || progress.summary.failedCount > 0
          ? 'ERROR'
          : 'ALL';
      if (filterMode.value !== nextFilter) {
        skipNextFilterWatch = true;
        filterMode.value = nextFilter;
      }
      activeTab.value = 'workspace';
      currentStep.value = 2;
      await loadStagingRows();
      notify({
        type: 'info',
        message: hasRetryableErrors
          ? `Membuka baris gagal untuk ${item.fileName}. Perbaiki lalu klik Retry Confirm.`
          : `Melanjutkan staging untuk ${item.fileName}.`,
      });
      return;
    }

    if (progress.status === 'PROCESSING') {
      activeTab.value = 'workspace';
      currentStep.value = 3;
      startProgressPolling();
      notify({
        type: 'info',
        message: `Import ${item.fileName} sedang diproses. Memantau progres realtime...`,
      });
      return;
    }

    notify({
      type: 'warning',
      message: `Status import ${item.fileName} sudah berubah menjadi ${progress.status}.`,
    });
    await loadImportHistory();
  } catch (error) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Gagal membuka kembali data staging.',
    });
  }
}

async function handleDownloadReport(payload: {
  url: string | null | undefined;
  type: ImportReportType;
}): Promise<void> {
  if (!payload.url || !importStore.selectedHistoryDetail) return;

  try {
    const blob = await importStore.downloadImportReport(
      payload.url,
      payload.type
    );
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = buildReportFileName(
      importStore.selectedHistoryDetail.item.jobId,
      payload.type,
      payload.url,
      blob.type
    );
    link.click();
    URL.revokeObjectURL(objectUrl);
  } catch (error) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Gagal mengunduh laporan import.',
    });
  }
}

function buildReportFileName(
  jobId: string,
  type: ImportReportType,
  reportUrl: string,
  contentType: string
): string {
  const urlPath = reportUrl.split(/[?#]/)[0];
  const urlExtension = urlPath.split('.').pop()?.toLowerCase();
  const contentExtension = contentType.toLowerCase().includes('csv')
    ? 'csv'
    : contentType.toLowerCase().includes('excel')
    ? 'xls'
    : 'xlsx';
  const extension =
    urlExtension && ['csv', 'xls', 'xlsx'].includes(urlExtension)
      ? urlExtension
      : contentExtension;

  return `${jobId}-${type}-report.${extension}`;
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick);
  syncInitialJobState();
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleOutsideClick);
  stopProgressPolling();
});
</script>
