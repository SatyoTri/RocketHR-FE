<template>
  <div class="flex flex-col gap-4 pt-2">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 class="text-base font-semibold text-ink-primary">Import History</h2>
        <p class="mt-0.5 text-xs text-ink-muted">
          Riwayat proses import dan detail hasil validasi sebelumnya.
        </p>
      </div>

      <Button
        color="secondary"
        size="small"
        :icon-left-component="Refresh"
        :loading="loadingHistory"
        :disabled="loadingHistory"
        @click="$emit('refresh')"
      >
        Refresh
      </Button>
    </div>

    <BaseTable
      ref="historyTableRef"
      :pagination="pagination"
      :columns="historyColumns"
      :data="tableData"
      :loading="loadingHistory"
      :has-actions="true"
      :selectable="false"
      @update:pagination="$emit('update:pagination', $event)"
      @request="$emit('request', $event)"
    >
      <template #cell-createdDate="{ value }">
        {{ formatImportDateTime(value) }}
      </template>

      <template #cell-status="{ row }">
        <span
          class="inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold"
          :class="statusClass(row.status)"
        >
          <span class="h-1.5 w-1.5 rounded-full bg-current" />
          {{ formatImportStatus(row.status) }}
        </span>
      </template>

      <template #actions="{ row }">
        <div class="inline-flex flex-nowrap items-center justify-center gap-1.5">
          <Button
            v-if="
              row.status === 'PENDING' ||
              row.status === 'FAILED' ||
              (row.status === 'COMPLETED' && row.summary.failedCount > 0)
            "
            color="primary"
            size="small"
            :icon-left-component="EditPencil"
            :loading="resumingJobId === row.jobId"
            :disabled="resumingJobId !== null || loadingDetail"
            @click="$emit('resume', row)"
          >
            {{ row.status === 'PENDING' ? 'Lanjutkan' : 'Perbaiki & Retry' }}
          </Button>
          <Button
            color="secondary"
            size="small"
            :loading="loadingDetail"
            :disabled="loadingDetail || resumingJobId !== null"
            @click="$emit('viewDetail', row)"
          >
            View Detail
          </Button>
        </div>
      </template>
    </BaseTable>

    <!-- History Detail Modal -->
    <Teleport to="body">
      <div
        v-if="selectedDetail"
        class="fixed inset-0 z-[1000] flex items-center justify-center bg-ink-primary/40 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-labelledby="import-history-detail-title"
        @click.self="$emit('closeDetail')"
      >
        <div
          class="flex max-h-[calc(100vh-2rem)] w-full max-w-[760px] flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-modal"
        >
          <header
            class="flex items-start justify-between gap-4 border-b border-border px-6 py-4"
          >
            <div>
              <p
                id="import-history-detail-title"
                class="text-base font-semibold text-ink-primary"
              >
                Import Details
              </p>
              <p class="mt-0.5 text-xs text-ink-muted">
                {{ selectedDetail.item.fileName }}
              </p>
            </div>
            <button
              type="button"
              class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
              aria-label="Close details"
              @click="$emit('closeDetail')"
            >
              <i class="fas fa-times text-sm"></i>
            </button>
          </header>

          <section class="flex-1 overflow-y-auto px-6 py-5">
            <div class="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="flex flex-col gap-1">
                <span class="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  Mode
                </span>
                <span class="text-sm font-medium text-ink-primary">
                  {{ selectedDetail.item.mode }}
                </span>
              </div>
              <div class="flex flex-col gap-1">
                <span class="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  Status
                </span>
                <span
                  class="inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                  :class="statusClass(selectedDetail.item.status)"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-current" />
                  {{ formatImportStatus(selectedDetail.item.status) }}
                </span>
              </div>
              <div class="flex flex-col gap-1">
                <span class="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  Uploaded By
                </span>
                <span class="text-sm font-medium text-ink-primary">
                  {{ selectedDetail.item.uploadedBy || '-' }}
                </span>
              </div>
              <div class="flex flex-col gap-1">
                <span class="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  Imported At
                </span>
                <span class="text-sm font-medium tabular-nums text-ink-primary">
                  {{ formatImportDateTime(selectedDetail.item.createdDate) }}
                </span>
              </div>
            </div>

            <div class="mb-5 grid grid-cols-3 gap-3">
              <div
                class="flex flex-col gap-1 rounded-lg border border-border bg-canvas px-4 py-3"
              >
                <span class="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  Total
                </span>
                <span class="text-lg font-bold tabular-nums text-ink-primary">
                  {{ selectedDetail.item.summary.totalRows }}
                </span>
              </div>
              <div
                class="flex flex-col gap-1 rounded-lg border border-border bg-canvas px-4 py-3"
              >
                <span class="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  Success
                </span>
                <span class="text-lg font-bold tabular-nums text-brand-primary">
                  {{ selectedDetail.item.summary.successCount }}
                </span>
              </div>
              <div
                class="flex flex-col gap-1 rounded-lg border border-border bg-canvas px-4 py-3"
              >
                <span class="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  Failed
                </span>
                <span class="text-lg font-bold tabular-nums text-semantic-danger">
                  {{ selectedDetail.item.summary.failedCount }}
                </span>
              </div>
            </div>

            <div
              v-if="
                selectedDetail.item.resultFileUrl ||
                selectedDetail.item.errorReportUrl
              "
              class="mb-5 flex flex-wrap gap-2"
            >
              <Button
                v-if="selectedDetail.item.resultFileUrl"
                color="secondary"
                size="small"
                :icon-left-component="Download"
                :loading="downloadingReport === 'result'"
                :disabled="downloadingReport !== null"
                @click="
                  $emit('downloadReport', {
                    url: selectedDetail.item.resultFileUrl,
                    type: 'result',
                  })
                "
              >
                Download Result
              </Button>
              <Button
                v-if="selectedDetail.item.errorReportUrl"
                color="secondary"
                size="small"
                :icon-left-component="Download"
                :loading="downloadingReport === 'error'"
                :disabled="downloadingReport !== null"
                @click="
                  $emit('downloadReport', {
                    url: selectedDetail.item.errorReportUrl,
                    type: 'error',
                  })
                "
              >
                Download Error Report
              </Button>
            </div>

            <h3 class="mb-3 text-sm font-semibold text-ink-primary">
              Processing Log
            </h3>
            <div v-if="selectedDetail.logs.length" class="flex flex-col gap-2.5">
              <article
                v-for="entry in selectedDetail.logs"
                :key="entry.logId"
                class="rounded-lg border px-4 py-3"
                :class="
                  entry.level === 'ERROR'
                    ? 'border-semantic-danger-border bg-semantic-danger-soft'
                    : 'border-border bg-canvas'
                "
              >
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold"
                    :class="logLevelClass(entry.level)"
                  >
                    {{ entry.level }}
                  </span>
                  <time class="text-xs tabular-nums text-ink-muted">
                    {{ formatImportDateTime(entry.timestamp) }}
                  </time>
                </div>
                <p class="mt-2 text-xs text-ink-primary">{{ entry.message }}</p>
                <p
                  v-if="entry.rowNumber || entry.columnName"
                  class="mt-1 text-xs text-ink-muted"
                >
                  <span v-if="entry.rowNumber">Row {{ entry.rowNumber }}</span>
                  <span v-if="entry.rowNumber && entry.columnName"> · </span>
                  <span v-if="entry.columnName">
                    {{ formatImportColumnLabel(entry.columnName, columns) }}
                  </span>
                </p>
              </article>
            </div>
            <p v-else class="text-xs text-ink-muted">
              Belum ada log pemrosesan untuk riwayat import ini.
            </p>
          </section>

          <footer
            class="flex items-center justify-end gap-2 border-t border-border bg-canvas px-6 py-3.5"
          >
            <Button
              v-if="selectedDetail.item.status === 'PENDING'"
              color="primary"
              size="small"
              :icon-left-component="EditPencil"
              :loading="resumingJobId === selectedDetail.item.jobId"
              :disabled="resumingJobId !== null"
              @click="$emit('resume', selectedDetail.item)"
            >
              Lanjutkan ke Perbaikan
            </Button>
            <Button color="secondary" size="small" @click="$emit('closeDetail')">
              Close
            </Button>
          </footer>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Download, EditPencil, Refresh } from '@iconoir/vue';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import type {
  ImportHistoryDetail,
  ImportHistoryItem,
  ImportJobStatus,
  ImportReportType,
} from '@/types/import/import.types';
import type {
  PageDto,
  PaginationDto,
  TableColumn,
  TableRequestDto,
} from '@/types/pagination/pagination';
import {
  formatImportColumnLabel,
  formatImportDateTime,
  formatImportStatus,
  type ImportColumnConfig,
} from './types';

defineProps<{
  tableData: PageDto<ImportHistoryItem>;
  pagination: PaginationDto;
  loadingHistory: boolean;
  loadingDetail: boolean;
  resumingJobId?: string | null;
  downloadingReport: ImportReportType | null;
  selectedDetail: ImportHistoryDetail | null;
  columns?: Record<string, ImportColumnConfig>;
}>();

defineEmits<{
  'update:pagination': [pagination: PaginationDto];
  request: [request: TableRequestDto];
  refresh: [];
  resume: [item: ImportHistoryItem];
  viewDetail: [item: ImportHistoryItem];
  closeDetail: [];
  downloadReport: [
    payload: { url: string | null | undefined; type: ImportReportType }
  ];
}>();

const historyTableRef = ref<{ requestServerInteraction(): void } | null>(null);

const historyColumns: TableColumn<ImportHistoryItem>[] = [
  {
    key: 'createdDate',
    label: 'Import Time',
    width: '170px',
    sortable: false,
  },
  { key: 'fileName', label: 'File Name', sortable: false },
  { key: 'mode', label: 'Mode', width: '100px', sortable: false },
  {
    key: 'uploadedBy',
    label: 'Uploaded By',
    width: '150px',
    sortable: false,
  },
  {
    key: 'totalRows',
    label: 'Total',
    field: (item) => item.summary.totalRows,
    width: '80px',
    sortable: false,
  },
  {
    key: 'successCount',
    label: 'Success',
    field: (item) => item.summary.successCount,
    width: '90px',
    sortable: false,
  },
  {
    key: 'failedCount',
    label: 'Failed',
    field: (item) => item.summary.failedCount,
    width: '80px',
    sortable: false,
  },
  { key: 'status', label: 'Status', width: '130px', sortable: false },
];

function statusClass(status: ImportJobStatus): string {
  if (status === 'COMPLETED') {
    return 'border-semantic-success-border bg-semantic-success-soft text-semantic-success-ink';
  }
  if (status === 'FAILED') {
    return 'border-semantic-danger-border bg-semantic-danger-soft text-semantic-danger-ink';
  }
  if (status === 'PENDING') {
    return 'border-semantic-warning-border bg-semantic-warning-soft text-semantic-warning-ink';
  }
  if (status === 'CANCELLED') {
    return 'border-border bg-surface-subtle text-ink-secondary';
  }
  return 'border-semantic-info-border bg-semantic-info-soft text-semantic-info-ink';
}

function logLevelClass(level: 'INFO' | 'WARNING' | 'ERROR'): string {
  if (level === 'ERROR') {
    return 'border-semantic-danger-border bg-semantic-danger-soft text-semantic-danger-ink';
  }
  if (level === 'WARNING') {
    return 'border-semantic-warning-border bg-semantic-warning-soft text-semantic-warning-ink';
  }
  return 'border-semantic-info-border bg-semantic-info-soft text-semantic-info-ink';
}

function requestServerInteraction(): void {
  historyTableRef.value?.requestServerInteraction();
}

defineExpose({
  requestServerInteraction,
});
</script>
