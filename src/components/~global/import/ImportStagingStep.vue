<template>
  <div class="import-staging-step">
    <!-- Staging Warning Banner -->
    <div class="staging-banner">
      <span class="staging-banner-icon" aria-hidden="true">
        <ShieldCheck :width="20" :height="20" />
      </span>
      <div class="staging-banner-text">
        <p class="staging-banner-title">
          Mode Pertinjau &amp; Validasi (Staging) - Data belum disimpan ke
          database
          <span v-if="fileName" class="staging-file-chip">
            {{ fileName }}<template v-if="importMode"> · {{ importMode }}</template>
          </span>
        </p>
        <p class="staging-banner-subtitle">
          Periksa ringkasan dibawah. Anda dapat mengedit sel yang ditandai merah
          secara langsung di tabel sebelum melakukan import final.
        </p>
      </div>
    </div>

    <!-- 4 KPI Summary Cards -->
    <div class="kpi-grid">
      <div class="kpi-card">
        <p class="kpi-label">Total Rows Parsed</p>
        <p class="kpi-value">
          {{ formatNumber(summaryCounts.totalRows) }}
        </p>
        <p class="kpi-helper">Baris terbaca dari file</p>
      </div>

      <div class="kpi-card">
        <p class="kpi-label">Valid / Ready to Import</p>
        <p class="kpi-value">
          {{ formatNumber(summaryCounts.validCount) }}
        </p>
        <p class="kpi-helper">Memenuhi seluruh aturan</p>
      </div>

      <div class="kpi-card">
        <p class="kpi-label">Needs Attention (Error)</p>
        <p
          class="kpi-value"
          :class="{ 'is-error-value': summaryCounts.errorCount > 0 }"
        >
          {{ formatNumber(summaryCounts.errorCount) }}
        </p>
        <p class="kpi-helper">Perlu diperbaiki sebelum import</p>
      </div>

      <div class="kpi-card">
        <p class="kpi-label">Data Readiness</p>
        <div class="readiness-row">
          <span class="readiness-percent">{{ readinessPercentage }}%</span>
          <div class="readiness-track">
            <div
              class="readiness-fill"
              :style="{ width: `${readinessPercentage}%` }"
            />
          </div>
        </div>
        <p class="kpi-helper">Target 100% valid untuk import penuh</p>
      </div>
    </div>

    <!-- Filter & Search Bar -->
    <div class="staging-toolbar">
      <div class="filter-group">
        <span class="filter-label">Tampilkan:</span>
        <div class="filter-buttons" role="group" aria-label="Filter baris">
          <button
            type="button"
            class="filter-btn"
            :class="{ 'is-active': filterMode === 'ERROR' }"
            @click="emitFilterChange('ERROR')"
          >
            Errors Only
          </button>
          <button
            type="button"
            class="filter-btn"
            :class="{ 'is-active': filterMode === 'ALL' }"
            @click="emitFilterChange('ALL')"
          >
            All Rows
          </button>
          <button
            type="button"
            class="filter-btn"
            :class="{ 'is-active': filterMode === 'VALID' }"
            @click="emitFilterChange('VALID')"
          >
            Valid Only
          </button>
        </div>
      </div>

      <div class="search-group">
        <div class="staging-search-box">
          <span class="search-left-icon" aria-hidden="true">
            <Search :width="16" :height="16" />
          </span>
          <input
            type="text"
            class="staging-search-input"
            placeholder="Cari data staging..."
            :value="searchText"
            @input="handleSearchInput"
            @keyup.enter="$emit('search')"
          />
          <button
            v-if="searchText"
            type="button"
            class="search-clear-btn"
            title="Hapus pencarian"
            @click="clearSearch"
          >
            <Xmark :width="15" :height="15" />
          </button>
          <button
            type="button"
            class="search-submit-btn"
            @click="$emit('search')"
          >
            Search
          </button>
        </div>

        <button
          type="button"
          class="refresh-icon-btn"
          title="Muat ulang data staging"
          :disabled="loadingRows"
          @click="$emit('refresh')"
        >
          <Refresh
            :width="17"
            :height="17"
            :class="{ 'is-spinning': loadingRows }"
          />
        </button>
      </div>
    </div>

    <!-- Error Notice -->
    <p v-if="requestError" class="staging-request-error">
      <WarningCircle :width="16" :height="16" />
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
            class="inline-editor"
          >
            <select
              v-if="getColumnConfig(columnKey)?.type === 'select'"
              class="inline-input"
              :class="{ 'is-invalid': Boolean(row.errors[columnKey]) }"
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
              class="inline-checkbox"
            >
              <input
                type="checkbox"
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
              class="inline-input"
              :class="{ 'is-invalid': Boolean(row.errors[columnKey]) }"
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
            class="staging-cell-btn"
            :class="{
              'is-editable': isRowEditable(row),
              'has-cell-error': Boolean(row.errors[columnKey]),
            }"
            :title="
              row.errors[columnKey] ||
              (isRowEditable(row) ? 'Klik untuk mengedit baris ini' : undefined)
            "
            @click="beginEdit(row)"
          >
            <span
              class="cell-value"
              :class="{ 'error-pill-box': Boolean(row.errors[columnKey]) }"
            >
              {{ formatCellDisplay(columnKey, row) || '-' }}
            </span>
          </button>
        </template>

        <!-- Status Column -->
        <template #cell-status="{ row }">
          <span
            class="status-pill"
            :class="statusBadgeClass(row.status)"
            :title="Object.values(row.errors).join('; ') || undefined"
          >
            <span class="status-dot" />
            {{ formatImportStatus(row.status) }}
          </span>
          <span
            v-if="row.status === 'ERROR' || Object.keys(row.errors).length > 0"
            class="row-error-marker is-hidden"
            aria-hidden="true"
          />
        </template>

        <!-- Validate Message & Action Column -->
        <template #cell-validateMessage="{ row }">
          <div class="validate-action-cell">
            <div v-if="editingRowId === row.rowId" class="inline-edit-actions">
              <Button
                size="small"
                color="primary"
                :loading="updatingRowId === row.rowId"
                :disabled="updatingRowId !== null || !hasDraftChanges"
                @click="saveEdit(row)"
              >
                <Check :width="15" :height="15" class="mr-1" />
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
                class="validation-message-block"
              >
                <span class="validation-icon" aria-hidden="true">
                  <WarningCircle :width="16" :height="16" />
                </span>
                <div class="validation-messages">
                  <p
                    v-for="(message, field) in row.errors"
                    :key="`${row.rowId}-${field}`"
                    class="validation-message-line"
                  >
                    {{ message }}
                  </p>
                </div>
                <button
                  v-if="isRowEditable(row)"
                  type="button"
                  class="row-edit-trigger"
                  title="Edit baris ini"
                  @click="beginEdit(row)"
                >
                  <EditPencil :width="15" :height="15" />
                </button>
              </div>
              <span v-else class="valid-message-text">
                <CheckCircle :width="15" :height="15" />
                <span>Valid</span>
              </span>
            </template>
          </div>
        </template>
      </BaseTable>
    </div>

    <!-- Bottom Footer Actions -->
    <div class="staging-footer">
      <p class="footer-hint">
        <template v-if="summaryCounts.errorCount > 0">
          Masih terdapat
          <strong>{{ summaryCounts.errorCount }} baris error</strong>. Perbaiki
          seluruh error terlebih dahulu sebelum melakukan import ke database.
        </template>
        <template v-else-if="summaryCounts.validCount > 0">
          Seluruh
          <strong>{{ formatNumber(summaryCounts.validCount) }} baris</strong>
          telah valid dan siap disimpan ke database.
        </template>
      </p>

      <div class="footer-actions">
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
          :icon-left-component="CloudUpload"
          :loading="confirming"
          :disabled="!canConfirmImport"
          @click="$emit('confirm')"
        >
          Confirm &amp; Import to Database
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
  ...dataColumnKeys.value.map((key) => ({
    key,
    label: formatImportColumnLabel(key, props.columns),
    width: props.columns?.[key]?.width,
    sortable: props.columns?.[key]?.sortable ?? false,
    field: (row: StagingRow) => formatCellDisplay(key, row),
  })),
  { key: 'status', label: 'Status', width: '115px', sortable: false },
  {
    key: 'validateMessage',
    label: 'Validate Message & Action',
    width: '280px',
    sortable: false,
  },
]);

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

function isRowEditable(row: StagingRow): boolean {
  return (
    row.status === 'ERROR' &&
    props.jobStatus === 'PENDING' &&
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
  if (status === 'ERROR' || status === 'FAILED') return 'is-error';
  if (status === 'VALID' || status === 'COMPLETED') return 'is-valid';
  return 'is-neutral';
}

function requestServerInteraction(): void {
  tableRef.value?.requestServerInteraction();
}

defineExpose({
  requestServerInteraction,
  cancelEdit,
});
</script>

<style scoped lang="scss">
.import-staging-step {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding-bottom: 1.5rem;
}

/* Staging Info Banner */
.staging-banner {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.9rem 1.15rem;
  border-radius: 10px;
  border: 1px solid var(--color-yellow-400);
  background-color: var(--color-yellow-50);
}

.staging-banner-icon {
  color: var(--color-yellow-600);
  flex-shrink: 0;
  margin-top: 2px;
}

.staging-banner-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: var(--font-size-b2);
  font-weight: var(--font-weight-semibold);
  color: var(--color-yellow-700);
  margin-bottom: 0.15rem;
}

.staging-file-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.1rem 0.55rem;
  border-radius: 999px;
  background-color: var(--color-white-100);
  border: 1px solid var(--color-yellow-300);
  font-size: var(--font-size-c2);
  font-weight: var(--font-weight-medium);
  color: var(--color-yellow-900);
}

.staging-banner-subtitle {
  font-size: var(--font-size-c1);
  color: var(--color-yellow-800);
}

/* KPI Grid */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.kpi-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.15rem 1.25rem;
  background-color: var(--color-white-100);
  border: 1px solid var(--color-grey-100);
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(17, 24, 39, 0.04);
  min-height: 112px;
}

.kpi-label {
  font-size: var(--font-size-b3);
  font-weight: var(--font-weight-medium);
  color: var(--color-grey-700);
}

.kpi-value {
  font-size: 1.85rem;
  font-weight: var(--font-weight-bold);
  line-height: 1.2;
  color: var(--color-primary-800);
  margin: 0.35rem 0;

  &.is-error-value {
    color: var(--color-red-600);
  }
}

.kpi-helper {
  font-size: var(--font-size-c1);
  color: var(--color-grey-400);
}

.readiness-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin: 0.6rem 0;
}

.readiness-percent {
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary-800);
  min-width: 34px;
}

.readiness-track {
  flex: 1;
  height: 7px;
  border-radius: 999px;
  background-color: var(--color-grey-200);
  overflow: hidden;
}

.readiness-fill {
  height: 100%;
  border-radius: 999px;
  background-color: var(--color-green-600);
  transition: width 0.3s ease;
}

/* Toolbar */
.staging-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.filter-label {
  font-size: var(--font-size-b3);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-heading);
}

.filter-buttons {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.filter-btn {
  height: 36px;
  padding: 0 1rem;
  border-radius: var(--radius-control);
  border: 1px solid var(--color-grey-300);
  background-color: var(--color-white-100);
  color: var(--color-primary-700);
  font-size: var(--font-size-b3);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover:not(.is-active) {
    background-color: var(--color-grey-50);
    border-color: var(--color-grey-400);
  }

  &.is-active {
    background-color: var(--color-primary-600);
    border-color: var(--color-primary-600);
    color: var(--color-white-100);
    font-weight: var(--font-weight-semibold);
  }
}

.search-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.staging-search-box {
  display: flex;
  align-items: center;
  height: 36px;
  border: 1px solid var(--color-grey-300);
  border-radius: var(--radius-control);
  background-color: var(--color-white-100);
  overflow: hidden;

  &:focus-within {
    border-color: var(--color-primary-600);
  }
}

.search-left-icon {
  display: flex;
  align-items: center;
  padding-left: 0.65rem;
  color: var(--color-grey-400);
}

.staging-search-input {
  width: 210px;
  height: 100%;
  border: none;
  outline: none;
  padding: 0 0.5rem;
  font-size: var(--font-size-b3);
  color: var(--color-primary-800);
  background: transparent;

  &::placeholder {
    color: var(--color-grey-400);
  }
}

.search-clear-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  padding: 0 0.45rem;
  color: var(--color-grey-500);
  cursor: pointer;

  &:hover {
    color: var(--color-primary-800);
  }
}

.search-submit-btn {
  height: 100%;
  padding: 0 1rem;
  border: none;
  background-color: var(--color-primary-600);
  color: var(--color-white-100);
  font-size: var(--font-size-b3);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: var(--color-primary-700);
  }
}

.refresh-icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: var(--radius-control);
  background-color: var(--color-primary-600);
  color: var(--color-white-100);
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover:not(:disabled) {
    background-color: var(--color-primary-700);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.is-spinning {
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.staging-request-error {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 0.9rem;
  border-radius: var(--radius-control);
  background-color: var(--color-red-50);
  border: 1px solid var(--color-red-200);
  color: var(--color-red-700);
  font-size: var(--font-size-b3);
}

/* Table Customization */
.staging-table-wrapper {
  :deep(.custom-table-row:has(.row-error-marker) td) {
    background-color: #fef2f2;
  }

  :deep(.custom-table-row:has(.row-error-marker):hover td) {
    background-color: #fee2e2;
  }
}

.staging-cell-btn {
  display: inline-flex;
  align-items: center;
  width: 100%;
  min-height: 30px;
  padding: 0.15rem 0.25rem;
  border: none;
  background: transparent;
  color: var(--color-primary-800);
  font-size: var(--font-size-b3);
  text-align: left;
  cursor: default;

  &.is-editable {
    cursor: pointer;
    border-radius: 6px;

    &:hover .cell-value:not(.error-pill-box) {
      text-decoration: underline;
      text-decoration-style: dotted;
    }
  }
}

.cell-value {
  overflow-wrap: anywhere;

  &.error-pill-box {
    display: inline-block;
    padding: 0.2rem 0.65rem;
    border: 1px solid var(--color-red-400);
    border-radius: 6px;
    background-color: var(--color-white-100);
    color: var(--color-red-600);
    font-weight: var(--font-weight-medium);
  }
}

.inline-editor {
  min-width: 130px;
}

.inline-input {
  width: 100%;
  height: 32px;
  padding: 0 0.55rem;
  border: 1px solid var(--color-grey-300);
  border-radius: 6px;
  background-color: var(--color-white-100);
  font-size: var(--font-size-b3);
  color: var(--color-primary-800);
  outline: none;

  &:focus {
    border-color: var(--color-blue-500);
    box-shadow: 0 0 0 2px rgba(0, 149, 255, 0.12);
  }

  &.is-invalid {
    border-color: var(--color-red-500);
    color: var(--color-red-700);
  }
}

.inline-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: var(--font-size-b3);
  cursor: pointer;
}

/* Status Pill */
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.65rem;
  border-radius: 6px;
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
  white-space: nowrap;

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: currentColor;
  }

  &.is-error {
    background-color: var(--color-white-100);
    border: 1px solid var(--color-red-300);
    color: var(--color-red-600);
  }

  &.is-valid {
    background-color: var(--color-green-50);
    border: 1px solid var(--color-green-300);
    color: var(--color-green-700);
  }

  &.is-neutral {
    background-color: var(--color-grey-50);
    border: 1px solid var(--color-grey-300);
    color: var(--color-grey-600);
  }
}

/* Validate Message & Action Cell */
.validate-action-cell {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.inline-edit-actions {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.validation-message-block {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  width: 100%;
}

.validation-icon {
  color: var(--color-grey-600);
  flex-shrink: 0;
  margin-top: 1px;
}

.validation-messages {
  flex: 1;
  min-width: 0;
}

.validation-message-line {
  font-size: var(--font-size-c1);
  line-height: 1.4;
  color: var(--color-grey-700);
  white-space: normal;
}

.row-edit-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  background-color: var(--color-white-100);
  color: var(--color-primary-700);
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    border-color: var(--color-primary-500);
    background-color: var(--color-grey-50);
  }
}

.valid-message-text {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--font-size-c1);
  color: var(--color-green-700);
  font-weight: var(--font-weight-medium);
}

/* Bottom Action Bar */
.staging-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-grey-200);
  flex-wrap: wrap;
}

.footer-hint {
  font-size: var(--font-size-c1);
  color: var(--color-grey-500);

  strong {
    color: var(--color-primary-800);
  }
}

.footer-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-left: auto;
}

@media screen and (max-width: 1024px) {
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media screen and (max-width: 640px) {
  .kpi-grid {
    grid-template-columns: 1fr;
  }

  .staging-search-input {
    width: 150px;
  }
}
</style>
