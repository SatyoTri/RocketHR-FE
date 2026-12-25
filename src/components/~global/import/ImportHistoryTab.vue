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
        <StatusBadge :variant="statusVariant(row.status)" size="xs">
          {{ formatImportStatus(row.status) }}
        </StatusBadge>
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
    <BaseModal
      :open="Boolean(selectedDetail)"
      title="Import Details"
      :subtitle="selectedDetail?.item.fileName ?? ''"
      size="xl"
      scrollable
      @close="$emit('closeDetail')"
    >
      <section v-if="selectedDetail" class="px-6 py-5">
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
            <StatusBadge
              :variant="statusVariant(selectedDetail.item.status)"
              size="xs"
              class="w-fit"
            >
              {{ formatImportStatus(selectedDetail.item.status) }}
            </StatusBadge>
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
          <StatCard
            label="Total"
            :value="selectedDetail.item.summary.totalRows"
            tone="primary"
            size="md"
          />
          <StatCard
            label="Success"
            :value="selectedDetail.item.summary.successCount"
            tone="success"
            size="md"
          />
          <StatCard
            label="Failed"
            :value="selectedDetail.item.summary.failedCount"
            tone="danger"
            size="md"
          />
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

        <h3 class="mb-3 font-display text-sm font-bold text-ink-primary">
          Processing Log
        </h3>
        <div v-if="selectedDetail.logs.length" class="flex flex-col gap-2.5">
          <article
            v-for="entry in selectedDetail.logs"
            :key="entry.logId"
            class="rounded-xl border px-4 py-3"
            :class="
              entry.level === 'ERROR'
                ? 'border-semantic-danger-border bg-semantic-danger-soft'
                : 'border-border bg-canvas'
            "
          >
            <div class="flex items-center justify-between gap-2">
              <StatusBadge :variant="logLevelVariant(entry.level)" size="xs">
                {{ entry.level }}
              </StatusBadge>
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

      <template #footer>
        <Button
          v-if="selectedDetail?.item.status === 'PENDING'"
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
      </template>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Download, EditPencil, Refresh } from '@iconoir/vue';
import BaseModal from '@/components/~global/BaseModal.vue';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import StatCard from '@/components/~global/StatCard.vue';
import StatusBadge, {
  type StatusBadgeVariant,
} from '@/components/~global/StatusBadge.vue';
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

function statusVariant(status: ImportJobStatus): StatusBadgeVariant {
  if (status === 'COMPLETED') return 'success';
  if (status === 'FAILED') return 'danger';
  if (status === 'PENDING') return 'warning';
  if (status === 'CANCELLED') return 'neutral';
  return 'brand';
}

function logLevelVariant(
  level: 'INFO' | 'WARNING' | 'ERROR'
): StatusBadgeVariant {
  if (level === 'ERROR') return 'danger';
  if (level === 'WARNING') return 'warning';
  return 'brand';
}

function requestServerInteraction(): void {
  historyTableRef.value?.requestServerInteraction();
}

defineExpose({
  requestServerInteraction,
});
</script>
