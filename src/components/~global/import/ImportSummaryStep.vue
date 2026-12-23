<template>
  <div class="flex flex-col gap-8 pb-8">
    <!-- Top Summary Header & Progress Bar -->
    <div class="flex flex-wrap items-start justify-between gap-6">
      <div>
        <h2 class="mb-0.5 text-base font-semibold text-ink-primary">
          Import Summary
        </h2>
        <p class="text-xs text-ink-muted">Result of the latest import.</p>
      </div>

      <div class="flex w-full max-w-[440px] flex-col gap-2 sm:min-w-[320px]">
        <div class="grid grid-cols-2 items-end gap-4 sm:grid-cols-[auto_1fr_auto]">
          <div class="flex flex-col gap-0.5">
            <span class="whitespace-nowrap text-xs text-ink-muted">Total Diproses</span>
            <span class="text-base font-bold tabular-nums text-ink-primary">
              {{ formatNumber(totalProcessed) }}
            </span>
          </div>

          <div class="flex flex-col gap-0.5">
            <span class="whitespace-nowrap text-xs text-ink-muted">
              Berhasil masuk database
            </span>
            <span class="text-base font-bold tabular-nums text-brand-primary">
              {{ formatNumber(successCount) }}
            </span>
          </div>

          <div class="flex flex-col gap-0.5 sm:text-right">
            <span class="whitespace-nowrap text-xs text-ink-muted">Progress</span>
            <span class="text-base font-bold tabular-nums text-ink-primary">
              {{ progressPercentage }}%
            </span>
          </div>
        </div>

        <div class="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
          <div
            class="h-full rounded-full transition-all duration-200"
            :class="[
              isFailed || isCancelled
                ? 'bg-semantic-danger'
                : isProcessing
                ? 'progress-shimmer bg-brand-primary'
                : 'bg-brand-primary',
            ]"
            :style="{ width: `${progressPercentage}%` }"
          />
        </div>
      </div>
    </div>

    <!-- Body State A: Processing / Pending -->
    <div
      v-if="isProcessing"
      class="flex flex-col items-center justify-center gap-5 px-4 py-8 text-center"
    >
      <h3 class="text-lg font-semibold text-ink-primary">
        Proses Import Sedang Berlangsung...
      </h3>

      <div
        class="flex w-[300px] max-w-full items-center justify-center rounded-2xl border border-border bg-surface-subtle px-6 pt-5 pb-3"
        aria-hidden="true"
      >
        <svg
          class="block h-auto w-full"
          viewBox="0 0 280 148"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="140" cy="130" rx="92" ry="8" fill="#CBD5E1" />
          <circle cx="122" cy="46" r="24" fill="#0F172A" />
          <path
            d="M98 48C98 34 109 24 123 24C137 24 148 34 148 48C148 60 141 68 134 72L108 72C102 68 98 59 98 48Z"
            fill="#0F172A"
          />
          <circle cx="125" cy="48" r="14" fill="#F8FAFC" />
          <circle cx="121" cy="46" r="2" fill="#0F172A" />
          <circle cx="130" cy="46" r="2" fill="#0F172A" />
          <path
            d="M121 54C123 51.5 128 51.5 130 54"
            stroke="#0F172A"
            stroke-width="2"
            stroke-linecap="round"
          />
          <path
            d="M95 112C95 88 106 74 124 74C142 74 152 88 152 112H95Z"
            fill="#F8FAFC"
            stroke="#0F172A"
            stroke-width="2.5"
          />
          <rect
            x="119"
            y="95"
            width="12"
            height="15"
            rx="2"
            fill="#FFFFFF"
            stroke="#475569"
            stroke-width="1.5"
          />
          <line
            x1="125"
            y1="74"
            x2="125"
            y2="95"
            stroke="#475569"
            stroke-width="1.5"
          />
          <path
            d="M138 124L148 84H208L198 124H138Z"
            fill="#94A3B8"
            stroke="#0F172A"
            stroke-width="2.5"
            stroke-linejoin="round"
          />
          <rect
            x="128"
            y="123"
            width="80"
            height="6"
            rx="3"
            fill="#64748B"
            stroke="#0F172A"
            stroke-width="2"
          />
          <circle cx="174" cy="104" r="5" fill="#FFFFFF" opacity="0.85" />
          <path
            d="M168 38C178 32 190 34 196 42"
            stroke="#059669"
            stroke-width="2.5"
            stroke-linecap="round"
            class="animate-pulse"
          />
          <path
            d="M174 49C182 45 190 47 194 52"
            stroke="#10B981"
            stroke-width="2.5"
            stroke-linecap="round"
            opacity="0.7"
            class="animate-pulse"
          />
          <circle cx="88" cy="34" r="4" fill="#10B981" opacity="0.6" />
          <circle cx="204" cy="60" r="3.5" fill="#64748B" opacity="0.45" />
        </svg>
      </div>

      <p class="max-w-[460px] text-sm text-ink-secondary">
        <template v-if="totalProcessed > 0">
          Memproses
          <strong class="font-semibold text-ink-primary">{{
            formatNumber(processedCount)
          }}</strong>
          dari
          <strong class="font-semibold text-ink-primary">{{
            formatNumber(totalProcessed)
          }}</strong>
          baris
          <span v-if="fileName">
            (<strong class="font-semibold text-ink-primary">{{
              fileName
            }}</strong>)
          </span>
          · {{ formatNumber(successCount) }} berhasil
          <template v-if="failedCount > 0">
            , {{ formatNumber(failedCount) }} gagal
          </template>
        </template>
        <template v-else-if="fileName">
          Memproses file
          <strong class="font-semibold text-ink-primary">{{ fileName }}</strong>
          ke database...
        </template>
      </p>

      <div class="mt-2 flex items-center justify-center gap-3">
        <Button color="secondary" size="small" @click="$emit('cancel')">
          Batalkan Import
        </Button>
      </div>
    </div>

    <!-- Body State B: Completed -->
    <div
      v-else-if="isCompleted"
      class="flex flex-col items-center justify-center gap-5 px-4 py-8 text-center"
    >
      <div
        class="flex h-16 w-16 items-center justify-center rounded-full bg-semantic-success-soft text-semantic-success"
      >
        <CheckCircle :width="34" :height="34" />
      </div>
      <h3 class="text-lg font-semibold text-ink-primary">
        Import Berhasil Diselesaikan
      </h3>
      <p class="max-w-[460px] text-sm text-ink-secondary">
        File
        <strong class="font-semibold text-ink-primary">{{
          fileName || '-'
        }}</strong>
        telah selesai diproses ke database.
      </p>

      <div class="mt-1 grid w-full max-w-[460px] grid-cols-1 gap-4 sm:grid-cols-3">
        <div
          class="flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 shadow-card"
        >
          <span class="text-xs text-ink-muted">Total Baris</span>
          <span class="text-xl font-bold tabular-nums text-ink-primary">{{
            formatNumber(totalProcessed)
          }}</span>
        </div>
        <div
          class="flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 shadow-card"
        >
          <span class="text-xs text-ink-muted">Berhasil</span>
          <span class="text-xl font-bold tabular-nums text-brand-primary">{{
            formatNumber(successCount)
          }}</span>
        </div>
        <div
          class="flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 shadow-card"
        >
          <span class="text-xs text-ink-muted">Gagal</span>
          <span
            class="text-xl font-bold tabular-nums"
            :class="
              summaryCounts.failedCount > 0
                ? 'text-semantic-danger'
                : 'text-ink-primary'
            "
          >
            {{ formatNumber(summaryCounts.failedCount) }}
          </span>
        </div>
      </div>

      <div class="mt-2 flex flex-wrap items-center justify-center gap-3">
        <Button
          v-if="failedCount > 0"
          color="warning"
          size="small"
          @click="$emit('reviewFailed')"
        >
          Perbaiki &amp; Retry Baris Gagal
        </Button>
        <Button color="secondary" size="small" @click="$emit('viewHistory')">
          Lihat Import History
        </Button>
        <Button color="primary" size="small" @click="$emit('startNew')">
          Import File Baru
        </Button>
      </div>
    </div>

    <!-- Body State C: Cancelled -->
    <div
      v-else-if="isCancelled"
      class="flex flex-col items-center justify-center gap-5 px-4 py-8 text-center"
    >
      <div
        class="flex h-16 w-16 items-center justify-center rounded-full bg-semantic-warning-soft text-semantic-warning"
      >
        <WarningTriangle :width="34" :height="34" />
      </div>
      <h3 class="text-lg font-semibold text-ink-primary">
        Proses Import Dibatalkan
      </h3>
      <p class="max-w-[460px] text-sm text-ink-secondary">
        Proses import untuk file
        <strong class="font-semibold text-ink-primary">{{
          fileName || '-'
        }}</strong>
        telah dibatalkan. Baris yang sudah sempat tersimpan tetap tercatat di
        Import History.
      </p>

      <div class="mt-1 grid w-full max-w-[460px] grid-cols-1 gap-4 sm:grid-cols-3">
        <div
          class="flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 shadow-card"
        >
          <span class="text-xs text-ink-muted">Total Baris</span>
          <span class="text-xl font-bold tabular-nums text-ink-primary">{{
            formatNumber(totalProcessed)
          }}</span>
        </div>
        <div
          class="flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 shadow-card"
        >
          <span class="text-xs text-ink-muted">Berhasil</span>
          <span class="text-xl font-bold tabular-nums text-brand-primary">{{
            formatNumber(successCount)
          }}</span>
        </div>
        <div
          class="flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 shadow-card"
        >
          <span class="text-xs text-ink-muted">Gagal</span>
          <span class="text-xl font-bold tabular-nums text-semantic-danger">{{
            formatNumber(failedCount)
          }}</span>
        </div>
      </div>

      <div class="mt-2 flex flex-wrap items-center justify-center gap-3">
        <Button
          v-if="failedCount > 0"
          color="warning"
          size="small"
          @click="$emit('reviewFailed')"
        >
          Perbaiki &amp; Retry Baris Gagal
        </Button>
        <Button color="secondary" size="small" @click="$emit('viewHistory')">
          Lihat Import History
        </Button>
        <Button color="primary" size="small" @click="$emit('startNew')">
          Import File Baru
        </Button>
      </div>
    </div>

    <!-- Body State D: Failed -->
    <div
      v-else
      class="flex flex-col items-center justify-center gap-5 px-4 py-8 text-center"
    >
      <div
        class="flex h-16 w-16 items-center justify-center rounded-full bg-semantic-danger-soft text-semantic-danger"
      >
        <WarningTriangle :width="34" :height="34" />
      </div>
      <h3 class="text-lg font-semibold text-ink-primary">Proses Import Gagal</h3>
      <p class="max-w-[460px] text-sm text-ink-secondary">
        Terjadi kendala saat menyimpan data dari
        <strong class="font-semibold text-ink-primary">{{
          fileName || '-'
        }}</strong>. Silakan cek detail di tab Import History atau coba unggah ulang.
      </p>

      <div class="mt-1 grid w-full max-w-[460px] grid-cols-1 gap-4 sm:grid-cols-3">
        <div
          class="flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 shadow-card"
        >
          <span class="text-xs text-ink-muted">Total Baris</span>
          <span class="text-xl font-bold tabular-nums text-ink-primary">{{
            formatNumber(totalProcessed)
          }}</span>
        </div>
        <div
          class="flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 shadow-card"
        >
          <span class="text-xs text-ink-muted">Berhasil</span>
          <span class="text-xl font-bold tabular-nums text-brand-primary">{{
            formatNumber(successCount)
          }}</span>
        </div>
        <div
          class="flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 shadow-card"
        >
          <span class="text-xs text-ink-muted">Gagal</span>
          <span class="text-xl font-bold tabular-nums text-semantic-danger">{{
            formatNumber(summaryCounts.failedCount)
          }}</span>
        </div>
      </div>

      <div class="mt-2 flex flex-wrap items-center justify-center gap-3">
        <Button color="primary" size="small" @click="$emit('reviewFailed')">
          Perbaiki &amp; Retry
        </Button>
        <Button color="secondary" size="small" @click="$emit('viewHistory')">
          Lihat Import History
        </Button>
        <Button color="secondary" size="small" @click="$emit('startNew')">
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
  reviewFailed: [];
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

<style scoped>
.progress-shimmer {
  background-image: linear-gradient(
    90deg,
    var(--color-brand-primary) 0%,
    var(--color-brand-ring) 50%,
    var(--color-brand-primary) 100%
  );
  background-size: 200% 100%;
  animation: progressShimmer 1.4s linear infinite;
}

@keyframes progressShimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
