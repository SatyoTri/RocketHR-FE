<template>
  <div
    class="left-banner is-flex is-flex-direction-column is-justify-content-space-between h-100"
  >
    <!-- Header Greeting -->
    <div class="greeting-header mb-2">
      <p class="is-size-7 has-text-grey font-medium mb-1">
        {{ formattedDate }}
      </p>
      <h1 class="title is-3 has-text-weight-extrabold mb-2 text-slate">
        {{ greeting }}, {{ employeeName }}!
      </h1>
      <p class="subtitle is-6 has-text-grey">
        Here's your overview of workforce information and HC activities.
      </p>
    </div>

    <!-- Stat Card (Tinggi Ditingkatkan) -->
    <div
      class="card stat-card p-5 is-flex is-justify-content-space-between is-align-items-center"
    >
      <div class="stat-info is-flex is-flex-direction-column">
        <span class="is-size-7 font-semibold text-slate mb-1"
          >Turnover Rate</span
        >
        <div class="is-size-1 has-text-weight-bold text-slate my-1">
          {{ turnoverRate }}%
        </div>

        <div
          class="stat-trend is-flex is-align-items-center has-text-danger is-size-7 mb-4"
        >
          <span class="icon is-small mr-1">
            <i class="fas fa-arrow-down"></i>
          </span>
          <span>{{ trendText }}</span>
        </div>

        <div>
          <button
            class="button is-small is-rounded is-light btn-detail font-semibold"
            @click="$emit('view-detail')"
          >
            <span>View Detail</span>
            <span class="icon is-small ml-1">
              <i class="fas fa-arrow-right"></i>
            </span>
          </button>
        </div>
      </div>

      <!-- Decorative Line Chart Graphic -->
      <div class="chart-graphic">
        <svg viewBox="0 0 200 100" class="sparkline-svg">
          <path
            d="M 10 80 Q 60 75 100 70 T 150 20 Q 170 35 190 45"
            fill="none"
            stroke="#475569"
            stroke-width="2.5"
          />
          <line
            x1="150"
            y1="20"
            x2="150"
            y2="90"
            stroke="#cbd5e1"
            stroke-dasharray="3 3"
          />
          <circle cx="150" cy="20" r="4" fill="#334155" />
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
  return userStore.user?.employee?.name || userStore.user?.username || '-';
});

const greeting = computed(() => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 11) {
    return 'Good Morning';
  }

  if (hour >= 11 && hour < 15) {
    return 'Good Afternoon';
  }

  if (hour >= 15 && hour < 18) {
    return 'Good Evening';
  }

  return 'Good Night';
});

defineEmits<{
  (e: 'view-detail'): void;
}>();
</script>

<style scoped>
.h-100 {
  height: 100%;
}

.font-medium {
  font-weight: 500;
}

.font-semibold {
  font-weight: 600;
}

.has-text-weight-extrabold {
  font-weight: 800;
}

.text-slate {
  color: #0f172a;
}

/* Custom Stat Card styling dengan Bulma override */
.stat-card {
  background-color: #ffffff;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
  min-height: 190px;
  position: relative;
  overflow: hidden;
}

/* Detail Button styling */
.btn-detail {
  background-color: #f1f5f9;
  border-color: #cbd5e1;
  color: #334155;
  transition: all 0.2s ease;
}

.btn-detail:hover {
  background-color: #e2e8f0;
  color: #0f172a;
}

/* Graphic area sizing */
.chart-graphic {
  width: 45%;
  height: 120px; /* Ditingkatkan selaras dengan tinggi kartu */
}

.sparkline-svg {
  width: 100%;
  height: 100%;
}
</style>
