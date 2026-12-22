<template>
  <div class="flex h-full flex-col justify-between gap-5">
    <!-- Hero Greeting Card -->
    <div class="hero-greeting-card">
      <div class="hero-glow"></div>
      <div class="relative z-10">
        <span class="date-pill mb-3 inline-flex items-center gap-1.5">
          <i class="far fa-calendar-alt text-[11px]"></i>
          <span>{{ formattedDate }}</span>
        </span>
        <h1 class="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {{ greeting }}, {{ employeeName }}!
        </h1>
        <p class="mt-1.5 text-sm text-indigo-100/85">
          Ringkasan aktivitas Human Capital dan metrik tenaga kerja Anda hari ini.
        </p>
      </div>
    </div>

    <!-- KPI Stat Card -->
    <div class="stat-card flex items-center justify-between gap-4">
      <div class="flex flex-col">
        <span class="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Turnover Rate
        </span>
        <div class="mt-1 flex items-baseline gap-2.5">
          <span class="font-display text-4xl font-extrabold tracking-tight text-ink-primary tabular-nums">
            {{ turnoverRate }}%
          </span>
          <span class="trend-badge inline-flex items-center gap-1">
            <i class="fas fa-arrow-down text-[10px]"></i>
            <span>{{ trendText }}</span>
          </span>
        </div>

        <div class="mt-4">
          <button
            type="button"
            class="btn-detail inline-flex items-center gap-2"
            @click="$emit('view-detail')"
          >
            <span>View Analytics</span>
            <i class="fas fa-arrow-right text-[11px]"></i>
          </button>
        </div>
      </div>

      <!-- Smooth Gradient Sparkline -->
      <div class="chart-graphic hidden sm:block">
        <svg viewBox="0 0 200 100" class="h-full w-full">
          <defs>
            <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.28" />
              <stop offset="100%" stop-color="#4f46e5" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 10 80 Q 60 75 100 66 T 150 22 Q 170 35 190 42 L 190 95 L 10 95 Z"
            fill="url(#sparkFill)"
          />
          <path
            d="M 10 80 Q 60 75 100 66 T 150 22 Q 170 35 190 42"
            fill="none"
            stroke="#4f46e5"
            stroke-width="2.75"
            stroke-linecap="round"
          />
          <line
            x1="150"
            y1="22"
            x2="150"
            y2="92"
            stroke="#c7d2fe"
            stroke-dasharray="3 3"
          />
          <circle cx="150" cy="22" r="5" fill="#4f46e5" stroke="#ffffff" stroke-width="2" />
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
    trendText: '-1.2% vs Last Month',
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
.hero-greeting-card {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  padding: 26px 28px;
  background: linear-gradient(135deg, #0f172a 0%, #312e81 58%, #4f46e5 100%);
  box-shadow: 0 14px 30px -12px rgba(49, 46, 129, 0.55);
}

.hero-glow {
  position: absolute;
  width: 260px;
  height: 260px;
  right: -60px;
  top: -80px;
  border-radius: 9999px;
  background: rgba(167, 139, 250, 0.3);
  filter: blur(50px);
  pointer-events: none;
}

.date-pill {
  font-size: 0.72rem;
  font-weight: 600;
  color: #e0e7ff;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  padding: 4px 10px;
  border-radius: 9999px;
}

.stat-card {
  background: var(--color-surface);
  border-radius: 18px;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-card);
  padding: 22px 26px;
  min-height: 168px;
}

.trend-badge {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--color-semantic-success-ink);
  background: var(--color-semantic-success-soft);
  border: 1px solid var(--color-semantic-success-border);
  padding: 2px 8px;
  border-radius: 9999px;
}

.btn-detail {
  background: var(--color-brand-soft);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand-active);
  font-size: 0.76rem;
  font-weight: 600;
  padding: 7px 14px;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-detail:hover {
  background: var(--color-brand-primary);
  border-color: var(--color-brand-primary);
  color: #ffffff;
}

.chart-graphic {
  width: 44%;
  height: 112px;
}
</style>
