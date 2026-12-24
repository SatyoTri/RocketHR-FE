<template>
  <div class="flex h-full flex-col justify-between gap-6">
    <!-- Open Executive Greeting Header -->
    <div class="pt-2">
      <p class="text-xs font-semibold text-brand-action">
        {{ formattedDate }}
      </p>
      <h1
        class="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-brand-primary sm:text-[2.1rem]"
      >
        {{ greeting }}, {{ employeeName }}!
      </h1>
      <p class="mt-2 text-sm text-ink-muted">
        Here's your overview of workforce information and HC activities.
      </p>
    </div>

    <!-- KPI Stat Card (Turnover Rate) -->
    <div class="stat-card flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
      <div class="flex flex-col items-start">
        <span class="text-xs font-semibold text-ink-secondary">
          Turnover Rate
        </span>
        <span
          class="mt-1.5 font-display text-4xl font-extrabold tracking-tight text-brand-primary tabular-nums"
        >
          {{ turnoverRate }}%
        </span>

        <span class="trend-badge mt-2.5 inline-flex items-center gap-1.5">
          <i class="fas fa-arrow-trend-down text-[10px]"></i>
          <span>{{ trendText }}</span>
        </span>

        <button
          type="button"
          class="btn-detail mt-4 inline-flex items-center gap-2"
          @click="$emit('view-detail')"
        >
          <span>View Detail</span>
          <i class="fas fa-arrow-right text-[11px]"></i>
        </button>
      </div>

      <!-- Framed Navy & Gold Area Chart -->
      <div class="chart-panel hidden sm:flex items-center justify-center">
        <svg viewBox="0 0 210 108" class="h-full w-full">
          <defs>
            <linearGradient id="navySparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0056b3" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#0056b3" stop-opacity="0.01" />
            </linearGradient>
          </defs>
          <path
            d="M 12 86 C 55 86, 75 68, 108 42 C 130 25, 146 24, 164 36 C 178 46, 188 58, 198 66 L 198 98 L 12 98 Z"
            fill="url(#navySparkFill)"
          />
          <path
            d="M 12 86 C 55 86, 75 68, 108 42 C 130 25, 146 24, 164 36 C 178 46, 188 58, 198 66"
            fill="none"
            stroke="#002b5b"
            stroke-width="2.6"
            stroke-linecap="round"
          />
          <line
            x1="146"
            y1="28"
            x2="146"
            y2="96"
            stroke="#cbd5e1"
            stroke-width="1.2"
            stroke-dasharray="3 3"
          />
          <circle
            cx="146"
            cy="28"
            r="5"
            fill="#f5a623"
            stroke="#002b5b"
            stroke-width="2"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user/user-store';
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    userName?: string;
    currentDate?: string;
    turnoverRate?: number | string;
    trendText?: string;
  }>(),
  {
    userName: '[User Name]',
    turnoverRate: 8.4,
    trendText: '-1.2% vs Previous Month',
  }
);

const userStore = useUserStore();

const formattedDate = computed(() => {
  if (props.currentDate) return props.currentDate;

  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
});

const employeeName = computed(() => {
  return userStore.user?.employee?.name || userStore.user?.username || 'User';
});

const greeting = computed(() => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return 'Good Morning';
  if (hour >= 11 && hour < 15) return 'Good Afternoon';
  if (hour >= 15 && hour < 18) return 'Good Evening';
  return 'Good Night';
});

defineEmits<{
  (e: 'view-detail'): void;
}>();
</script>

<style scoped>
.stat-card {
  background: var(--color-surface);
  border-radius: 18px;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-card);
  padding: 24px 26px;
  min-height: 190px;
}

.trend-badge {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--color-semantic-success-ink);
  background: var(--color-semantic-success-soft);
  border: 1px solid var(--color-semantic-success-border);
  padding: 3px 10px;
  border-radius: 9999px;
}

.btn-detail {
  background: var(--color-brand-soft);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand-action);
  font-size: 0.76rem;
  font-weight: 600;
  padding: 7px 14px;
  border-radius: 9px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-detail:hover {
  background: var(--color-brand-primary);
  border-color: var(--color-brand-primary);
  color: #ffffff;
}

.chart-panel {
  width: 46%;
  height: 132px;
  border-radius: 14px;
  border: 1px solid var(--color-border);
  background: #f8fafd;
  padding: 8px 12px;
}
</style>
