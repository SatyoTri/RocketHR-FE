<template>
  <div class="import-history-tab">
    <div class="history-toolbar">
      <div>
        <h2 class="history-title">Import History</h2>
        <p class="history-subtitle">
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
        <span class="history-status-pill" :class="statusClass(row.status)">
          <span class="status-dot" />
          {{ formatImportStatus(row.status) }}
        </span>
      </template>

      <template #actions="{ row }">
        <div class="history-row-actions">
          <Button
            v-if="row.status === 'PENDING'"
            color="primary"
            size="small"
            :icon-left-component="EditPencil"
            :loading="resumingJobId === row.jobId"
            :disabled="resumingJobId !== null || loadingDetail"
            @click="$emit('resume', row)"
          >
            Lanjutkan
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
    <div
      v-if="selectedDetail"
      class="modal is-active import-history-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-history-detail-title"
    >
      <div class="modal-background" @click="$emit('closeDetail')" />
      <div class="modal-card">
        <header class="modal-card-head">
          <div>
            <p id="import-history-detail-title" class="modal-card-title">
              Import Details
            </p>
            <p class="modal-subtitle mt-1">
              {{ selectedDetail.item.fileName }}
            </p>
          </div>
          <button
            class="delete"
            aria-label="Close details"
            @click="$emit('closeDetail')"
          />
        </header>

        <section class="modal-card-body">
          <div class="detail-meta-grid">
            <div class="meta-cell">
              <span class="meta-label">Mode</span>
              <span class="meta-value">{{ selectedDetail.item.mode }}</span>
            </div>
            <div class="meta-cell">
              <span class="meta-label">Status</span>
              <span
                class="history-status-pill"
                :class="statusClass(selectedDetail.item.status)"
              >
                <span class="status-dot" />
                {{ formatImportStatus(selectedDetail.item.status) }}
              </span>
            </div>
            <div class="meta-cell">
              <span class="meta-label">Uploaded By</span>
              <span class="meta-value">
                {{ selectedDetail.item.uploadedBy || '-' }}
              </span>
            </div>
            <div class="meta-cell">
              <span class="meta-label">Imported At</span>
              <span class="meta-value">
                {{ formatImportDateTime(selectedDetail.item.createdDate) }}
              </span>
            </div>
          </div>

          <div class="detail-counts-grid">
            <div class="count-box">
              <span class="meta-label">Total</span>
              <span class="count-value">
                {{ selectedDetail.item.summary.totalRows }}
              </span>
            </div>
            <div class="count-box">
              <span class="meta-label">Success</span>
              <span class="count-value is-success">
                {{ selectedDetail.item.summary.successCount }}
              </span>
            </div>
            <div class="count-box">
              <span class="meta-label">Failed</span>
              <span class="count-value is-danger">
                {{ selectedDetail.item.summary.failedCount }}
              </span>
            </div>
          </div>

          <div
            v-if="
              selectedDetail.item.resultFileUrl ||
              selectedDetail.item.errorReportUrl
            "
            class="detail-report-actions"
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

          <h3 class="log-section-title">Processing Log</h3>
          <div v-if="selectedDetail.logs.length" class="history-log-list">
            <article
              v-for="entry in selectedDetail.logs"
              :key="entry.logId"
              class="history-log-item"
              :class="`is-${entry.level.toLowerCase()}`"
            >
              <div class="log-item-header">
                <span class="tag" :class="logLevelClass(entry.level)">
                  {{ entry.level }}
                </span>
                <time class="log-time">
                  {{ formatImportDateTime(entry.timestamp) }}
                </time>
              </div>
              <p class="log-message">{{ entry.message }}</p>
              <p v-if="entry.rowNumber || entry.columnName" class="log-meta">
                <span v-if="entry.rowNumber">Row {{ entry.rowNumber }}</span>
                <span v-if="entry.rowNumber && entry.columnName"> · </span>
                <span v-if="entry.columnName">
                  {{ formatImportColumnLabel(entry.columnName, columns) }}
                </span>
              </p>
            </article>
          </div>
          <p v-else class="log-empty">
            Belum ada log pemrosesan untuk riwayat import ini.
          </p>
        </section>

        <footer class="modal-card-foot is-justify-content-flex-end">
          <Button
            v-if="selectedDetail.item.status === 'PENDING'"
            color="primary"
            size="small"
            class="mr-2"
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
  if (status === 'COMPLETED') return 'is-valid';
  if (status === 'FAILED') return 'is-error';
  if (status === 'PENDING') return 'is-pending';
  if (status === 'CANCELLED') return 'is-cancelled';
  return 'is-neutral';
}

function logLevelClass(level: 'INFO' | 'WARNING' | 'ERROR'): string {
  if (level === 'ERROR') return 'is-danger is-light';
  if (level === 'WARNING') return 'is-warning is-light';
  return 'is-info is-light';
}

function requestServerInteraction(): void {
  historyTableRef.value?.requestServerInteraction();
}

defineExpose({
  requestServerInteraction,
});
</script>

<style scoped lang="scss">
.import-history-tab {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 0.5rem;
}

.history-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.history-title {
  font-size: var(--font-size-s1);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-heading);
}

.history-subtitle {
  font-size: var(--font-size-c1);
  color: var(--color-grey-500);
  margin-top: 0.1rem;
}

.history-row-actions {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  flex-wrap: nowrap;
}

.history-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.65rem;
  border-radius: 6px;
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
  width: fit-content;

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: currentColor;
  }

  &.is-valid {
    background-color: var(--color-green-50);
    border: 1px solid var(--color-green-300);
    color: var(--color-green-700);
  }

  &.is-error {
    background-color: var(--color-red-50);
    border: 1px solid var(--color-red-300);
    color: var(--color-red-600);
  }

  &.is-pending {
    background-color: var(--color-yellow-50);
    border: 1px solid var(--color-yellow-400);
    color: var(--color-yellow-800);
  }

  &.is-cancelled {
    background-color: var(--color-grey-100);
    border: 1px solid var(--color-grey-300);
    color: var(--color-grey-600);
  }

  &.is-neutral {
    background-color: var(--color-blue-50);
    border: 1px solid var(--color-blue-200);
    color: var(--color-blue-700);
  }
}

.import-history-modal {
  z-index: 1000;

  .modal-card {
    width: min(760px, 95vw);
    max-height: calc(100vh - 2rem);
    border-radius: var(--radius-large);
    overflow: hidden;
  }

  .modal-card-body {
    overflow-y: auto;
  }
}

.modal-subtitle {
  font-size: var(--font-size-c1);
  color: var(--color-grey-500);
}

.detail-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
}

.meta-cell {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.meta-label {
  font-size: var(--font-size-c2);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-grey-500);
}

.meta-value {
  font-size: var(--font-size-b2);
  color: var(--color-primary-800);
  font-weight: var(--font-weight-medium);
}

.detail-counts-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.count-box {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 1px solid var(--color-grey-200);
  background-color: var(--color-grey-50);
}

.count-value {
  font-size: var(--font-size-h5);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary-800);

  &.is-success {
    color: var(--color-green-600);
  }

  &.is-danger {
    color: var(--color-red-600);
  }
}

.detail-report-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.log-section-title {
  font-size: var(--font-size-s2);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-heading);
  margin-bottom: 0.75rem;
}

.history-log-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.history-log-item {
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-grey-200);
  border-radius: var(--radius-container);
  background-color: var(--color-grey-50);

  &.is-error {
    border-color: var(--color-red-200);
    background-color: var(--color-red-50);
  }
}

.log-item-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.log-time {
  font-size: var(--font-size-c1);
  color: var(--color-grey-500);
}

.log-message {
  margin-top: 0.45rem;
  font-size: var(--font-size-b3);
  color: var(--color-primary-800);
}

.log-meta {
  margin-top: 0.25rem;
  font-size: var(--font-size-c1);
  color: var(--color-grey-500);
}

.log-empty {
  font-size: var(--font-size-b3);
  color: var(--color-grey-500);
}
</style>
