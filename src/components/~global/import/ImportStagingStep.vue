<template>
  <div class="flex flex-col gap-5 pb-6">
    <!-- Staging / Retry Banner -->
    <div
      v-if="isRetryMode"
      class="flex items-start gap-3 rounded-xl border border-semantic-danger-border bg-semantic-danger-soft px-4 py-3.5"
    >
      <span class="mt-0.5 shrink-0 text-semantic-danger" aria-hidden="true">
        <WarningCircle :width="20" :height="20" />
      </span>
      <div>
        <p
          class="mb-0.5 flex flex-wrap items-center gap-2 text-sm font-semibold text-semantic-danger-ink"
        >
          <span>
            Terdapat Error Saat Proses Confirm — Silakan Perbaiki &amp; Retry
          </span>
          <span
            v-if="fileName"
            class="inline-flex items-center rounded-full border border-semantic-danger-border bg-surface px-2.5 py-0.5 text-xs font-medium text-semantic-danger-ink"
          >
            {{ fileName }}<template v-if="importMode"> · {{ importMode }}</template>
          </span>
        </p>
        <p class="text-xs text-semantic-danger-ink/90">
          {{ formatNumber(summaryCounts.failedCount || summaryCounts.errorCount) }} baris gagal disimpan ke database<template v-if="summaryCounts.successCount > 0"> ({{ formatNumber(summaryCounts.successCount) }} baris sudah berhasil tersimpan dan tidak akan diduplikasi)</template>. Periksa pesan error di tabel, edit baris yang gagal jika diperlukan, lalu klik <strong>Retry Confirm &amp; Import</strong>.
        </p>
        <ul
          v-if="visibleErrorSummaries.length > 0"
          class="mt-2 space-y-1 border-t border-semantic-danger-border/50 pt-2 text-xs text-semantic-danger-ink"
        >
          <li
            v-for="item in visibleErrorSummaries"
            :key="item.rowId"
            class="flex items-baseline gap-1.5"
          >
            <span class="shrink-0 font-semibold">Baris {{ item.rowNumber }}:</span>
            <span class="break-words">{{ item.summary }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div
      v-else
      class="flex items-start gap-3 rounded-xl border border-semantic-warning-border bg-semantic-warning-soft px-4 py-3.5"
    >
      <span class="mt-0.5 shrink-0 text-semantic-warning" aria-hidden="true">
        <ShieldCheck :width="20" :height="20" />
      </span>
      <div>
        <p
          class="mb-0.5 flex flex-wrap items-center gap-2 text-sm font-semibold text-semantic-warning-ink"
        >
          <span>
            Mode Pertinjau &amp; Validasi (Staging) - Data belum disimpan ke
            database
          </span>
          <span
            v-if="fileName"
            class="inline-flex items-center rounded-full border border-semantic-warning-border bg-surface px-2.5 py-0.5 text-xs font-medium text-semantic-warning-ink"
          >
            {{ fileName }}<template v-if="importMode"> · {{ importMode }}</template>
          </span>
        </p>
        <p class="text-xs text-semantic-warning-ink/90">
          Periksa ringkasan dibawah. Anda dapat mengedit sel yang ditandai merah
          secara langsung di tabel sebelum melakukan import final.
        </p>
      </div>
    </div>

    <!-- 4 KPI Summary Cards -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div
        class="flex min-h-[112px] flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-card"
      >
        <p class="text-xs font-medium text-ink-muted">Total Rows Parsed</p>
        <p class="my-1.5 text-3xl leading-tight font-bold tabular-nums text-ink-primary">
          {{ formatNumber(summaryCounts.totalRows) }}
        </p>
        <p class="text-xs text-ink-subtle">Baris terbaca dari file</p>
      </div>

      <div
        class="flex min-h-[112px] flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-card"
      >
        <p class="text-xs font-medium text-ink-muted">Valid / Ready to Import</p>
        <p class="my-1.5 text-3xl leading-tight font-bold tabular-nums text-brand-primary">
          {{ formatNumber(summaryCounts.validCount) }}
        </p>
        <p class="text-xs text-ink-subtle">Memenuhi seluruh aturan</p>
      </div>

      <div
        class="flex min-h-[112px] flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-card"
      >
        <p class="text-xs font-medium text-ink-muted">Needs Attention (Error)</p>
        <p
          class="my-1.5 text-3xl leading-tight font-bold tabular-nums"
          :class="
            summaryCounts.errorCount > 0
              ? 'text-semantic-danger'
              : 'text-ink-primary'
          "
        >
          {{ formatNumber(summaryCounts.errorCount) }}
        </p>
        <p class="text-xs text-ink-subtle">Perlu diperbaiki sebelum import</p>
      </div>

      <div
        class="flex min-h-[112px] flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-card"
      >
        <p class="text-xs font-medium text-ink-muted">Data Readiness</p>
        <div class="my-2 flex items-center gap-2.5">
          <span class="min-w-[36px] text-sm font-bold tabular-nums text-ink-primary">
            {{ readinessPercentage }}%
          </span>
          <div class="h-2 flex-1 overflow-hidden rounded-full bg-surface-subtle">
            <div
              class="h-full rounded-full bg-brand-primary transition-all duration-300"
              :style="{ width: `${readinessPercentage}%` }"
            />
          </div>
        </div>
        <p class="text-xs text-ink-subtle">Target 100% valid untuk import penuh</p>
      </div>
    </div>

    <!-- Filter & Search Bar -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex flex-wrap items-center gap-2.5">
        <span class="text-xs font-semibold text-ink-primary">Tampilkan:</span>
        <div class="inline-flex items-center gap-1.5" role="group" aria-label="Filter baris">
          <button
            type="button"
            class="h-9 cursor-pointer rounded-md border px-3.5 text-xs font-medium transition-colors"
            :class="
              filterMode === 'ERROR'
                ? 'border-brand-primary bg-brand-primary font-semibold text-white'
                : 'border-border-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary'
            "
            @click="emitFilterChange('ERROR')"
          >
            Errors Only
          </button>
          <button
            type="button"
            class="h-9 cursor-pointer rounded-md border px-3.5 text-xs font-medium transition-colors"
            :class="
              filterMode === 'ALL'
                ? 'border-brand-primary bg-brand-primary font-semibold text-white'
                : 'border-border-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary'
            "
            @click="emitFilterChange('ALL')"
          >
            All Rows
          </button>
          <button
            type="button"
            class="h-9 cursor-pointer rounded-md border px-3.5 text-xs font-medium transition-colors"
            :class="
              filterMode === 'VALID'
                ? 'border-brand-primary bg-brand-primary font-semibold text-white'
                : 'border-border-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary'
            "
            @click="emitFilterChange('VALID')"
          >
            Valid Only
          </button>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <div
          class="flex h-9 items-center overflow-hidden rounded-md border border-border-strong bg-surface focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-ring/20"
        >
          <span class="flex items-center pl-2.5 text-ink-subtle" aria-hidden="true">
            <Search :width="15" :height="15" />
          </span>
          <input
            type="text"
            class="h-full w-40 border-0 bg-transparent px-2 text-xs text-ink-primary placeholder:text-ink-subtle focus:outline-none sm:w-52"
            placeholder="Cari data staging..."
            :value="searchText"
            @input="handleSearchInput"
            @keyup.enter="$emit('search')"
          />
          <button
            v-if="searchText"
            type="button"
            class="flex cursor-pointer items-center justify-center px-1.5 text-ink-muted hover:text-ink-primary"
            title="Hapus pencarian"
            @click="clearSearch"
          >
            <Xmark :width="15" :height="15" />
          </button>
          <button
            type="button"
            class="h-full cursor-pointer bg-brand-primary px-3.5 text-xs font-medium text-white transition-colors hover:bg-brand-hover"
            @click="$emit('search')"
          >
            Search
          </button>
        </div>

        <button
          type="button"
          class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-border-strong bg-surface text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary disabled:cursor-not-allowed disabled:opacity-50"
          title="Muat ulang data staging"
          :disabled="loadingRows"
          @click="$emit('refresh')"
        >
          <Refresh
            :width="17"
            :height="17"
            :class="{ 'animate-spin': loadingRows }"
          />
        </button>
      </div>
    </div>

    <!-- Error Notice -->
    <p
      v-if="requestError"
      class="flex items-center gap-2 rounded-md border border-semantic-danger-border bg-semantic-danger-soft px-3.5 py-2.5 text-xs font-medium text-semantic-danger-ink"
    >
      <WarningCircle :width="16" :height="16" class="shrink-0" />
      <span>{{ requestError }}</span>
    </p>

    <!-- Staging Table -->
    <div class="staging-table-wrapper">
      <BaseTable
        ref="tableRef"
        :pagination="pagination"
        :columns="tableColumns"
        :data="tableData"
        :loading="loadingRows"
        :has-actions="false"
        :selectable="false"
        @update:pagination="$emit('update:pagination', $event)"
        @request="$emit('request', $event)"
      >
        <template
          v-for="columnKey in dataColumnKeys"
          v-slot:[`cell-${columnKey}`]="{ row }"
        >
          <!-- Custom slot override if provided by consumer -->
          <slot
            v-if="$slots[`cell-${columnKey}`]"
            :name="`cell-${columnKey}`"
            :row="row"
            :is-editing="editingRowId === row.rowId"
            :draft-data="draftData"
            :update-draft="(val: unknown) => updateDraftValue(columnKey, val)"
            :begin-edit="() => beginEdit(row)"
          />

          <!-- Editing mode cell -->
          <div
            v-else-if="editingRowId === row.rowId"
            :key="`${row.rowId}-${columnKey}-edit`"
            class="min-w-[130px]"
          >
            <select
              v-if="getColumnConfig(columnKey)?.type === 'select'"
              class="h-8 w-full rounded-md border bg-surface px-2 text-xs text-ink-primary focus:outline-none focus:ring-2"
              :class="
                Boolean(row.errors[columnKey])
                  ? 'border-semantic-danger text-semantic-danger-ink focus:ring-semantic-danger/20'
                  : 'border-border-strong focus:border-brand-primary focus:ring-brand-ring/20'
              "
              :value="String(draftData[columnKey] ?? '')"
              @change="
                updateDraftValue(
                  columnKey,
                  ($event.target as HTMLSelectElement).value
                )
              "
            >
              <option value="">
                {{ getColumnConfig(columnKey)?.placeholder || 'Pilih...' }}
              </option>
              <option
                v-for="opt in getColumnConfig(columnKey)?.options || []"
                :key="opt.value"
                :value="opt.value"
              >
                {{ opt.label }}
              </option>
            </select>

            <label
              v-else-if="isBooleanField(columnKey, row.data[columnKey])"
              class="inline-flex cursor-pointer items-center gap-1.5 text-xs text-ink-primary"
            >
              <input
                type="checkbox"
                class="h-4 w-4 rounded border-border-strong accent-brand-primary"
                :checked="draftData[columnKey] === true"
                @change="
                  updateDraftValue(
                    columnKey,
                    ($event.target as HTMLInputElement).checked
                  )
                "
              />
              <span>{{ draftData[columnKey] ? 'Yes' : 'No' }}</span>
            </label>

            <input
              v-else
              class="h-8 w-full rounded-md border bg-surface px-2 text-xs text-ink-primary focus:outline-none focus:ring-2"
              :class="
                Boolean(row.errors[columnKey])
                  ? 'border-semantic-danger text-semantic-danger-ink focus:ring-semantic-danger/20'
                  : 'border-border-strong focus:border-brand-primary focus:ring-brand-ring/20'
              "
              :type="resolveInputType(columnKey, draftData[columnKey])"
              :value="normalizeInputValue(draftData[columnKey])"
              :placeholder="getColumnConfig(columnKey)?.placeholder || ''"
              @input="
                updateDraftValue(
                  columnKey,
                  parseInputValue(
                    columnKey,
                    ($event.target as HTMLInputElement).value
                  )
                )
              "
              @keydown.enter.prevent="saveEdit(row)"
              @keydown.esc.prevent="cancelEdit"
            />
          </div>

          <!-- Display mode cell -->
          <button
            v-else
            :key="`${row.rowId}-${columnKey}-view`"
            type="button"
            class="inline-flex min-h-[30px] w-full items-center rounded-md px-1 py-0.5 text-left text-xs text-ink-primary"
            :class="
              isRowEditable(row)
                ? 'cursor-pointer hover:underline hover:decoration-dotted'
                : 'cursor-default'
            "
            :title="
              row.errors[columnKey] ||
              (isRowEditable(row) ? 'Klik untuk mengedit baris ini' : undefined)
            "
            @click="beginEdit(row)"
          >
            <span
              class="break-words"
              :class="
                Boolean(row.errors[columnKey])
                  ? 'inline-block rounded-md border border-semantic-danger-border bg-surface px-2.5 py-0.5 font-medium text-semantic-danger-ink'
                  : ''
              "
            >
              {{ formatCellDisplay(columnKey, row) || '-' }}
            </span>
          </button>
        </template>

        <!-- Row Number Column -->
        <template #cell-rowNumber="{ row }">
          <span class="text-xs font-semibold tabular-nums text-ink-muted">
            #{{ row.rowNumber }}
          </span>
        </template>

        <!-- Status Column -->
        <template #cell-status="{ row }">
          <span
            class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold"
            :class="statusBadgeClass(row.status)"
            :title="Object.values(row.errors).join('; ') || undefined"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-current" />
            {{ formatImportStatus(row.status) }}
          </span>
          <span
            v-if="
              row.status === 'ERROR' ||
              row.status === 'FAILED' ||
              Object.keys(row.errors).length > 0
            "
            class="row-error-marker hidden"
            aria-hidden="true"
          />
        </template>

        <!-- Validate Message & Action Column -->
        <template #cell-validateMessage="{ row }">
          <div class="flex items-center gap-2">
            <div v-if="editingRowId === row.rowId" class="flex items-center gap-1.5">
              <Button
                size="small"
                color="primary"
                :loading="updatingRowId === row.rowId"
                :disabled="updatingRowId !== null || !hasDraftChanges"
                @click="saveEdit(row)"
              >
                <Check :width="14" :height="14" class="mr-1" />
                Simpan
              </Button>
              <Button
                size="small"
                color="secondary"
                :disabled="updatingRowId !== null"
                @click="cancelEdit"
              >
                Batal
              </Button>
            </div>

            <template v-else>
              <div
                v-if="Object.keys(row.errors).length > 0"
                class="flex w-full items-start gap-2"
              >
                <span class="mt-0.5 shrink-0 text-semantic-danger" aria-hidden="true">
                  <WarningCircle :width="16" :height="16" />
                </span>
                <div class="min-w-0 flex-1 space-y-0.5">
                  <p
                    v-for="(message, field) in row.errors"
                    :key="`${row.rowId}-${field}`"
                    class="whitespace-normal text-xs leading-snug text-ink-secondary"
                  >
                    {{ message }}
                  </p>
                </div>
                <button
                  v-if="isRowEditable(row)"
                  type="button"
                  class="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-ink-secondary transition-colors hover:border-brand-primary hover:bg-brand-soft hover:text-brand-primary"
                  title="Edit baris ini"
                  @click="beginEdit(row)"
                >
                  <EditPencil :width="14" :height="14" />
                </button>
              </div>
              <span
                v-else
                class="inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary"
              >
                <CheckCircle :width="15" :height="15" />
                <span>{{ row.status === 'COMPLETED' ? 'Tersimpan' : 'Valid' }}</span>
              </span>
            </template>
          </div>
        </template>
      </BaseTable>
    </div>

    <!-- Bottom Footer Actions -->
    <div
      class="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4"
    >
      <p class="text-xs text-ink-muted">
        <template v-if="isRetryMode">
          Terdapat
          <strong class="font-semibold text-semantic-danger">{{ formatNumber(summaryCounts.failedCount || summaryCounts.errorCount) }} baris gagal</strong>.
          Edit baris yang bermasalah lalu klik <strong>Retry Confirm &amp; Import</strong> (baris yang sudah tersimpan akan dilewati otomatis).
        </template>
        <template v-else-if="summaryCounts.errorCount > 0">
          Masih terdapat
          <strong class="font-semibold text-ink-primary">{{ summaryCounts.errorCount }} baris error</strong>.
          Perbaiki seluruh error terlebih dahulu sebelum melakukan import ke database.
        </template>
        <template v-else-if="summaryCounts.validCount > 0">
          Seluruh
          <strong class="font-semibold text-ink-primary">{{ formatNumber(summaryCounts.validCount) }} baris</strong>
          telah valid dan siap disimpan ke database.
        </template>
      </p>

      <div class="ml-auto flex items-center gap-2.5">
        <Button
          color="secondary"
          size="small"
          :disabled="confirming"
          @click="$emit('cancel')"
        >
          Batalkan
        </Button>
        <Button
          color="primary"
          size="small"
          :icon-left-component="isRetryMode ? Refresh : CloudUpload"
          :loading="confirming"
          :disabled="!canConfirmImport"
          @click="$emit('confirm')"
        >
          {{ isRetryMode ? 'Retry Confirm & Import' : 'Confirm & Import to Database' }}
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
  Check,
  CheckCircle,
  CloudUpload,
  EditPencil,
  Refresh,
  Search,
  ShieldCheck,
  WarningCircle,
  Xmark,
} from '@iconoir/vue';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import type {
  ImportJobStatus,
  ImportRowData,
  ImportSummaryCounts,
  StagingRow,
  StagingRowStatus,
} from '@/types/import/import.types';
import type {
  PageDto,
  PaginationDto,
  TableColumn,
  TableRequestDto,
} from '@/types/pagination/pagination';
import {
  formatImportCellValue,
  formatImportColumnLabel,
  formatImportStatus,
  type ImportColumnConfig,
  type StagingFilterMode,
} from './types';

const props = withDefaults(
  defineProps<{
    summaryCounts: ImportSummaryCounts;
    jobStatus?: ImportJobStatus | null;
    fileName?: string | null;
    importMode?: string | null;
    rows: StagingRow[];
    tableData: PageDto<StagingRow>;
    pagination: PaginationDto;
    filterMode: StagingFilterMode;
    searchText: string;
    loadingRows: boolean;
    updatingRowId: string | null;
    confirming: boolean;
    canConfirmImport: boolean;
    requestError?: string | null;
    columns?: Record<string, ImportColumnConfig>;
    columnOrder?: string[];
  }>(),
  {
    jobStatus: null,
    fileName: null,
    importMode: null,
    requestError: null,
    columns: undefined,
    columnOrder: undefined,
  }
);

const emit = defineEmits<{
  'update:filterMode': [mode: StagingFilterMode];
  'update:searchText': [value: string];
  'update:pagination': [pagination: PaginationDto];
  request: [request: TableRequestDto];
  search: [];
  refresh: [];
  saveRow: [
    payload: {
      row: StagingRow;
      data: ImportRowData;
      onDone: (updatedRow: StagingRow) => void;
    }
  ];
  cancel: [];
  confirm: [];
}>();

const tableRef = ref<{ requestServerInteraction(): void } | null>(null);
const editingRowId = ref<string | null>(null);
const draftData = ref<ImportRowData>({});
const originalDraftData = ref<ImportRowData>({});

const readinessPercentage = computed(() => {
  if (props.summaryCounts.totalRows <= 0) return 0;
  return Math.min(
    100,
    Math.round(
      (props.summaryCounts.validCount / props.summaryCounts.totalRows) * 100
    )
  );
});

const dataColumnKeys = computed(() => {
  const discovered = new Set<string>();
  for (const row of props.rows) {
    Object.keys(row.data).forEach((key) => discovered.add(key));
  }

  if (props.columnOrder && props.columnOrder.length > 0) {
    const ordered: string[] = [];
    for (const key of props.columnOrder) {
      if (discovered.has(key)) {
        ordered.push(key);
        discovered.delete(key);
      }
    }
    return [...ordered, ...Array.from(discovered)];
  }

  return Array.from(discovered);
});

const tableColumns = computed<TableColumn<StagingRow>[]>(() => [
  {
    key: 'rowNumber',
    label: 'Row',
    width: '68px',
    sortable: false,
    field: (row: StagingRow) => `#${row.rowNumber}`,
  },
  { key: 'status', label: 'Status', width: '115px', sortable: false },
  {
    key: 'validateMessage',
    label: 'Validate Message & Action',
    width: '300px',
    sortable: false,
  },
  ...dataColumnKeys.value.map((key) => ({
    key,
    label: formatImportColumnLabel(key, props.columns),
    width: props.columns?.[key]?.width,
    sortable: props.columns?.[key]?.sortable ?? false,
    field: (row: StagingRow) => formatCellDisplay(key, row),
  })),
]);

const visibleErrorSummaries = computed(() =>
  props.rows
    .filter((row) => Object.keys(row.errors).length > 0)
    .slice(0, 5)
    .map((row) => ({
      rowId: row.rowId,
      rowNumber: row.rowNumber,
      summary: Object.values(row.errors).join('; '),
    }))
);

const hasDraftChanges = computed(
  () =>
    JSON.stringify(draftData.value) !== JSON.stringify(originalDraftData.value)
);

watch(
  () => props.rows,
  (newRows) => {
    if (
      editingRowId.value &&
      !newRows.some((r) => r.rowId === editingRowId.value)
    ) {
      cancelEdit();
    }
  }
);

function getColumnConfig(key: string): ImportColumnConfig | undefined {
  return props.columns?.[key];
}

function formatNumber(value: number): string {
  return value.toLocaleString('id-ID');
}

function formatCellDisplay(key: string, row: StagingRow): string {
  const formatter = props.columns?.[key]?.formatter;
  if (formatter) {
    return formatter(row.data[key], row);
  }
  return formatImportCellValue(row.data[key]);
}

const isRetryMode = computed(
  () =>
    props.jobStatus === 'FAILED' ||
    (props.jobStatus === 'COMPLETED' && props.summaryCounts.failedCount > 0) ||
    props.rows.some((r) => r.status === 'FAILED')
);

function isRowEditable(row: StagingRow): boolean {
  const canEditJob =
    props.jobStatus === 'PENDING' ||
    props.jobStatus === 'FAILED' ||
    (props.jobStatus === 'COMPLETED' && props.summaryCounts.failedCount > 0);
  return (
    (row.status === 'ERROR' || row.status === 'FAILED') &&
    canEditJob &&
    props.updatingRowId === null
  );
}

function beginEdit(row: StagingRow): void {
  if (!isRowEditable(row)) return;
  editingRowId.value = row.rowId;
  draftData.value = { ...row.data };
  originalDraftData.value = { ...row.data };
}

function cancelEdit(): void {
  editingRowId.value = null;
  draftData.value = {};
  originalDraftData.value = {};
}

function updateDraftValue(key: string, value: unknown): void {
  draftData.value = { ...draftData.value, [key]: value };
}

function isBooleanField(key: string, value: unknown): boolean {
  return props.columns?.[key]?.type === 'boolean' || typeof value === 'boolean';
}

function resolveInputType(key: string, value: unknown): string {
  const configuredType = props.columns?.[key]?.type;
  if (
    configuredType === 'number' ||
    configuredType === 'date' ||
    configuredType === 'text'
  ) {
    return configuredType;
  }
  if (typeof value === 'number') return 'number';
  if (
    value instanceof Date ||
    (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value))
  ) {
    return 'date';
  }
  return 'text';
}

function normalizeInputValue(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

function parseInputValue(key: string, raw: string): unknown {
  const original = originalDraftData.value[key];
  const configuredType = props.columns?.[key]?.type;
  if (
    (configuredType === 'number' || typeof original === 'number') &&
    raw.trim() !== ''
  ) {
    const parsed = Number(raw);
    return Number.isNaN(parsed) ? raw : parsed;
  }
  return raw;
}

function saveEdit(row: StagingRow): void {
  if (!hasDraftChanges.value || props.updatingRowId !== null) return;
  emit('saveRow', {
    row,
    data: { ...draftData.value },
    onDone: (updatedRow: StagingRow) => {
      originalDraftData.value = { ...updatedRow.data };
      draftData.value = { ...updatedRow.data };
      if (updatedRow.status === 'VALID') {
        editingRowId.value = null;
      }
    },
  });
}

function emitFilterChange(mode: StagingFilterMode): void {
  if (props.filterMode === mode) return;
  emit('update:filterMode', mode);
}

function handleSearchInput(event: Event): void {
  emit('update:searchText', (event.target as HTMLInputElement).value);
}

function clearSearch(): void {
  emit('update:searchText', '');
  emit('search');
}

function statusBadgeClass(status: StagingRowStatus): string {
  if (status === 'ERROR' || status === 'FAILED') {
    return 'border-semantic-danger-border bg-semantic-danger-soft text-semantic-danger-ink';
  }
  if (status === 'VALID' || status === 'COMPLETED') {
    return 'border-semantic-success-border bg-semantic-success-soft text-semantic-success-ink';
  }
  return 'border-border bg-surface-subtle text-ink-secondary';
}

function requestServerInteraction(): void {
  tableRef.value?.requestServerInteraction();
}

defineExpose({
  requestServerInteraction,
  cancelEdit,
});
</script>

<style scoped>
.staging-table-wrapper :deep(tbody tr:has(.row-error-marker) td) {
  background-color: var(--color-semantic-danger-soft);
}

.staging-table-wrapper :deep(tbody tr:has(.row-error-marker):hover td) {
  background-color: color-mix(in srgb, var(--color-semantic-danger-soft) 70%, var(--color-semantic-danger-border) 30%);
}
</style>
