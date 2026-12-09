<template>
  <div class="import-summary-step">
    <!-- Top Summary Header & Progress Bar -->
    <div class="summary-header">
      <div class="summary-heading-block">
        <h2 class="summary-title">Import Summary</h2>
        <p class="summary-subtitle">Result of the latest import.</p>
      </div>

      <div class="summary-progress-block">
        <div class="summary-metrics">
          <div class="metric-item">
            <span class="metric-label">Total Diproses</span>
            <span class="metric-value">{{ formatNumber(totalProcessed) }}</span>
          </div>

          <div class="metric-item">
            <span class="metric-label">Berhasil masuk database</span>
            <span class="metric-value is-success">{{
              formatNumber(successCount)
            }}</span>
          </div>

          <div class="metric-item is-right">
            <span class="metric-label">Progress</span>
            <span class="metric-value">{{ progressPercentage }}%</span>
          </div>
        </div>

        <div class="summary-progress-track">
          <div
            class="summary-progress-fill"
            :class="{
              'is-processing': isProcessing,
              'is-failed': isFailed || isCancelled,
            }"
            :style="{ width: `${progressPercentage}%` }"
          />
        </div>
      </div>
    </div>

    <!-- Body State A: Processing / Pending -->
    <div v-if="isProcessing" class="summary-center-stage">
      <h3 class="stage-heading">Proses Import Sedang Berlangsung...</h3>

      <div class="processing-illustration-card" aria-hidden="true">
        <svg
          class="processing-svg"
          viewBox="0 0 280 148"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <!-- Soft desk shadow -->
          <ellipse cx="140" cy="130" rx="92" ry="8" fill="#D1D5DB" />
          <!-- Stylized working character silhouette -->
          <circle cx="122" cy="46" r="24" fill="#1F2937" />
          <path
            d="M98 48C98 34 109 24 123 24C137 24 148 34 148 48C148 60 141 68 134 72L108 72C102 68 98 59 98 48Z"
            fill="#1F2937"
          />
          <circle cx="125" cy="48" r="14" fill="#F9FAFB" />
          <circle cx="121" cy="46" r="2" fill="#1F2937" />
          <circle cx="130" cy="46" r="2" fill="#1F2937" />
          <path
            d="M121 54C123 51.5 128 51.5 130 54"
            stroke="#1F2937"
            stroke-width="2"
            stroke-linecap="round"
          />
          <!-- Torso -->
          <path
            d="M95 112C95 88 106 74 124 74C142 74 152 88 152 112H95Z"
            fill="#F9FAFB"
            stroke="#1F2937"
            stroke-width="2.5"
          />
          <!-- ID badge -->
          <rect
            x="119"
            y="95"
            width="12"
            height="15"
            rx="2"
            fill="#FFFFFF"
            stroke="#374151"
            stroke-width="1.5"
          />
          <line
            x1="125"
            y1="74"
            x2="125"
            y2="95"
            stroke="#374151"
            stroke-width="1.5"
          />
          <!-- Laptop -->
          <path
            d="M138 124L148 84H208L198 124H138Z"
            fill="#9CA3AF"
            stroke="#1F2937"
            stroke-width="2.5"
            stroke-linejoin="round"
          />
          <rect
            x="128"
            y="123"
            width="80"
            height="6"
            rx="3"
            fill="#6B7280"
            stroke="#1F2937"
            stroke-width="2"
          />
          <!-- Progress indicator dot on laptop lid -->
          <circle cx="174" cy="104" r="5" fill="#FFFFFF" opacity="0.85" />
          <!-- Floating sync / activity motion lines -->
          <path
            d="M168 38C178 32 190 34 196 42"
            stroke="#3DA755"
            stroke-width="2.5"
            stroke-linecap="round"
            class="pulse-line"
          />
          <path
            d="M174 49C182 45 190 47 194 52"
            stroke="#3DA755"
            stroke-width="2.5"
            stroke-linecap="round"
            opacity="0.7"
            class="pulse-line delay"
          />
          <circle cx="88" cy="34" r="4" fill="#3DA755" opacity="0.55" />
          <circle cx="204" cy="60" r="3.5" fill="#6B7280" opacity="0.45" />
        </svg>
      </div>

      <p class="stage-caption">
        <template v-if="totalProcessed > 0">
          Memproses
          <strong>{{ formatNumber(processedCount) }}</strong> dari
          <strong>{{ formatNumber(totalProcessed) }}</strong> baris
          <span v-if="fileName">
            (<strong>{{ fileName }}</strong>)
          </span>
          · {{ formatNumber(successCount) }} berhasil
          <template v-if="failedCount > 0">
            , {{ formatNumber(failedCount) }} gagal
          </template>
        </template>
        <template v-else-if="fileName">
          Memproses file <strong>{{ fileName }}</strong> ke database...
        </template>
      </p>

      <div class="stage-actions">
        <Button color="secondary" size="small" @click="$emit('cancel')">
          Batalkan Import
        </Button>
      </div>
    </div>

    <!-- Body State B: Completed -->
    <div v-else-if="isCompleted" class="summary-center-stage">
      <div class="result-badge is-success">
        <CheckCircle :width="36" :height="36" />
      </div>
      <h3 class="stage-heading">Import Berhasil Diselesaikan</h3>
      <p class="stage-caption">
        File <strong>{{ fileName || '-' }}</strong> telah selesai diproses ke
        database.
      </p>

      <div class="result-stats-row">
        <div class="result-stat-card">
          <span class="stat-label">Total Baris</span>
          <span class="stat-number">{{ formatNumber(totalProcessed) }}</span>
        </div>
        <div class="result-stat-card">
          <span class="stat-label">Berhasil</span>
          <span class="stat-number is-success">{{
            formatNumber(successCount)
          }}</span>
        </div>
        <div class="result-stat-card">
          <span class="stat-label">Gagal</span>
          <span
            class="stat-number"
            :class="{ 'is-danger': summaryCounts.failedCount > 0 }"
          >
            {{ formatNumber(summaryCounts.failedCount) }}
          </span>
        </div>
      </div>

      <div class="stage-actions">
        <Button color="secondary" size="small" @click="$emit('viewHistory')">
          Lihat Import History
        </Button>
        <Button color="primary" size="small" @click="$emit('startNew')">
          Import File Baru
        </Button>
      </div>
    </div>

    <!-- Body State C: Cancelled -->
    <div v-else-if="isCancelled" class="summary-center-stage">
      <div class="result-badge is-warning">
        <WarningTriangle :width="36" :height="36" />
      </div>
      <h3 class="stage-heading">Proses Import Dibatalkan</h3>
      <p class="stage-caption">
        Proses import untuk file <strong>{{ fileName || '-' }}</strong> telah
        dibatalkan. Baris yang sudah sempat tersimpan tetap tercatat di Import
        History.
      </p>

      <div class="result-stats-row">
        <div class="result-stat-card">
          <span class="stat-label">Total Baris</span>
          <span class="stat-number">{{ formatNumber(totalProcessed) }}</span>
        </div>
        <div class="result-stat-card">
          <span class="stat-label">Berhasil</span>
          <span class="stat-number is-success">{{
            formatNumber(successCount)
          }}</span>
        </div>
        <div class="result-stat-card">
          <span class="stat-label">Gagal</span>
          <span class="stat-number is-danger">{{
            formatNumber(failedCount)
          }}</span>
        </div>
      </div>

      <div class="stage-actions">
        <Button color="secondary" size="small" @click="$emit('viewHistory')">
          Lihat Import History
        </Button>
        <Button color="primary" size="small" @click="$emit('startNew')">
          Import File Baru
        </Button>
      </div>
    </div>

    <!-- Body State D: Failed -->
    <div v-else class="summary-center-stage">
      <div class="result-badge is-danger">
        <WarningTriangle :width="36" :height="36" />
      </div>
      <h3 class="stage-heading">Proses Import Gagal</h3>
      <p class="stage-caption">
        Terjadi kendala saat menyimpan data dari
        <strong>{{ fileName || '-' }}</strong
        >. Silakan cek detail di tab Import History atau coba unggah ulang.
      </p>

      <div class="result-stats-row">
        <div class="result-stat-card">
          <span class="stat-label">Total Baris</span>
          <span class="stat-number">{{ formatNumber(totalProcessed) }}</span>
        </div>
        <div class="result-stat-card">
          <span class="stat-label">Berhasil</span>
          <span class="stat-number is-success">{{
            formatNumber(successCount)
          }}</span>
        </div>
        <div class="result-stat-card">
          <span class="stat-label">Gagal</span>
          <span class="stat-number is-danger">{{
            formatNumber(summaryCounts.failedCount)
          }}</span>
        </div>
      </div>

      <div class="stage-actions">
        <Button color="secondary" size="small" @click="$emit('viewHistory')">
          Lihat Import History
        </Button>
        <Button color="primary" size="small" @click="$emit('startNew')">
          Upload Ulang
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { CheckCircle, WarningTriangle } from '@iconoir/vue';
import Button from '@/components/~global/Button.vue';
import type {
  ImportJobStatus,
  ImportProgress,
  ImportSummaryCounts,
} from '@/types/import/import.types';

const props = withDefaults(
  defineProps<{
    status?: ImportJobStatus | null;
    summaryCounts: ImportSummaryCounts;
    progress?: ImportProgress | null;
    fileName?: string | null;
  }>(),
  {
    status: 'PROCESSING',
    progress: null,
    fileName: null,
  }
);

defineEmits<{
  cancel: [];
  startNew: [];
  viewHistory: [];
}>();

const effectiveStatus = computed<ImportJobStatus>(
  () => props.progress?.status ?? props.status ?? 'PROCESSING'
);

const isProcessing = computed(
  () =>
    effectiveStatus.value === 'PROCESSING' ||
    effectiveStatus.value === 'PENDING'
);

const isCompleted = computed(() => effectiveStatus.value === 'COMPLETED');
const isFailed = computed(() => effectiveStatus.value === 'FAILED');
const isCancelled = computed(() => effectiveStatus.value === 'CANCELLED');

const totalProcessed = computed(
  () => props.progress?.summary.totalRows ?? props.summaryCounts.totalRows
);

const successCount = computed(
  () => props.progress?.summary.successCount ?? props.summaryCounts.successCount
);

const failedCount = computed(
  () => props.progress?.summary.failedCount ?? props.summaryCounts.failedCount
);

const processedCount = computed(() =>
  Math.min(totalProcessed.value, successCount.value + failedCount.value)
);

const progressPercentage = computed(() => {
  if (typeof props.progress?.percentage === 'number') {
    return Math.min(100, Math.max(0, Math.round(props.progress.percentage)));
  }
  if (isCompleted.value) return 100;
  if (totalProcessed.value > 0) {
    return Math.min(
      100,
      Math.round((processedCount.value / totalProcessed.value) * 100)
    );
  }
  return 0;
});

function formatNumber(value: number): string {
  return value.toLocaleString('id-ID');
}
</script>

<style scoped lang="scss">
.import-summary-step {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding-bottom: 2rem;
}

.summary-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.summary-title {
  font-size: var(--font-size-s1);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-heading);
  margin-bottom: 0.2rem;
}

.summary-subtitle {
  font-size: var(--font-size-c1);
  color: var(--color-grey-500);
}

.summary-progress-block {
  min-width: 320px;
  max-width: 440px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.summary-metrics {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1.25rem;
  align-items: end;
}

.metric-item {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;

  &.is-right {
    text-align: right;
  }
}

.metric-label {
  font-size: var(--font-size-c1);
  color: var(--color-grey-500);
  white-space: nowrap;
}

.metric-value {
  font-size: var(--font-size-s1);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary-800);

  &.is-success {
    color: var(--color-green-600);
  }
}

.summary-progress-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background-color: var(--color-grey-200);
  overflow: hidden;
}

.summary-progress-fill {
  height: 100%;
  border-radius: 999px;
  background-color: var(--color-green-600);
  transition: width 0.2s ease-out;

  &.is-processing {
    background-image: linear-gradient(
      90deg,
      var(--color-green-600) 0%,
      var(--color-green-400) 50%,
      var(--color-green-600) 100%
    );
    background-size: 200% 100%;
    animation: progressShimmer 1.4s linear infinite;
  }

  &.is-failed {
    background-color: var(--color-red-500);
  }
}

@keyframes progressShimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.summary-center-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem 1rem 2.5rem;
  gap: 1.25rem;
}

.stage-heading {
  font-size: var(--font-size-h4);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-heading);
}

.stage-caption {
  font-size: var(--font-size-b3);
  color: var(--color-grey-600);
  max-width: 460px;

  strong {
    color: var(--color-primary-800);
  }
}

.processing-illustration-card {
  width: 300px;
  max-width: 100%;
  padding: 1.25rem 1.5rem 0.75rem;
  border-radius: 14px;
  background-color: var(--color-grey-200);
  display: flex;
  align-items: center;
  justify-content: center;
}

.processing-svg {
  width: 100%;
  height: auto;
  display: block;
}

.pulse-line {
  animation: pulseOpacity 1.4s ease-in-out infinite;

  &.delay {
    animation-delay: 0.35s;
  }
}

@keyframes pulseOpacity {
  0%,
  100% {
    opacity: 0.25;
  }
  50% {
    opacity: 1;
  }
}

.result-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 68px;
  height: 68px;
  border-radius: 50%;

  &.is-success {
    background-color: var(--color-green-50);
    color: var(--color-green-600);
  }

  &.is-danger {
    background-color: var(--color-red-50);
    color: var(--color-red-600);
  }

  &.is-warning {
    background-color: var(--color-yellow-50);
    color: var(--color-yellow-700);
  }
}

.result-stats-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(120px, 1fr));
  gap: 1rem;
  width: 100%;
  max-width: 460px;
  margin-top: 0.25rem;
}

.result-stat-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  border: 1px solid var(--color-grey-200);
  background-color: var(--color-white-100);
}

.stat-label {
  font-size: var(--font-size-c1);
  color: var(--color-grey-500);
}

.stat-number {
  font-size: var(--font-size-h4);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary-800);

  &.is-success {
    color: var(--color-green-600);
  }

  &.is-danger {
    color: var(--color-red-600);
  }
}

.stage-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

@media screen and (max-width: 640px) {
  .summary-progress-block {
    min-width: 0;
  }

  .summary-metrics {
    grid-template-columns: 1fr 1fr;
  }

  .result-stats-row {
    grid-template-columns: 1fr;
  }
}
</style>
