<template>
  <div class="announcements-card flex h-full flex-col">
    <div class="mb-4 flex items-start justify-between">
      <div>
        <h2 class="font-display text-base font-bold text-ink-primary">
          Announcements
        </h2>
        <p class="mt-0.5 text-xs text-ink-muted">
          Latest platform updates &amp; HR notices
        </p>
      </div>
      <button
        type="button"
        class="btn-view-all inline-flex items-center gap-1.5"
        @click="$emit('view-all')"
      >
        <span>View All</span>
        <i class="fas fa-arrow-right text-[10px]"></i>
      </button>
    </div>

    <div class="flex flex-1 flex-col gap-4">
      <div
        v-for="(group, gIndex) in announcementGroups"
        :key="gIndex"
      >
        <span class="group-label mb-2 block">{{ group.label }}</span>
        <div class="space-y-2">
          <div
            v-for="(item, iIndex) in group.items"
            :key="iIndex"
            class="announcement-item flex items-center gap-3"
          >
            <div class="item-icon shrink-0">
              <i :class="item.icon || 'far fa-bell'"></i>
            </div>
            <div class="min-w-0 flex-1">
              <h3 class="truncate text-xs font-semibold text-ink-primary">
                {{ item.title }}
              </h3>
              <p class="mt-0.5 line-clamp-2 text-[11px] leading-snug text-ink-muted">
                {{ item.description }}
              </p>
            </div>
            <i
              v-if="item.hasArrow"
              class="fas fa-chevron-right text-[10px] text-ink-subtle"
            ></i>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface AnnouncementItem {
  title: string;
  description: string;
  icon?: string;
  hasArrow?: boolean;
}

export interface AnnouncementGroup {
  label: string;
  items: AnnouncementItem[];
}

withDefaults(
  defineProps<{
    announcementGroups?: AnnouncementGroup[];
  }>(),
  {
    announcementGroups: () => [
      {
        label: 'Today',
        items: [
          {
            title: 'RocketHR 2.0 Design System Live',
            description:
              'Nikmati antarmuka baru dengan navigasi lebih cepat dan mode keamanan multi-tenant 4 lapis.',
            icon: 'fas fa-sparkles',
            hasArrow: true,
          },
          {
            title: 'Scheduled Maintenance',
            description:
              'Pemeliharaan rutin dijadwalkan pada 25 September 2026, pukul 22:00 – 01:00 WIB.',
            icon: 'far fa-clock',
            hasArrow: true,
          },
        ],
      },
      {
        label: 'Earlier This Week',
        items: [
          {
            title: 'Attendance & Payroll Sync',
            description:
              'Rekonsiliasi data kehadiran dan periode payroll bulan berjalan sudah tersedia.',
            icon: 'far fa-calendar-check',
            hasArrow: false,
          },
        ],
      },
    ],
  }
);

defineEmits<{
  (e: 'view-all'): void;
}>();
</script>

<style scoped>
.announcements-card {
  background: var(--color-surface);
  border-radius: 20px;
  padding: 22px 24px;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-card);
}

.btn-view-all {
  background: transparent;
  border: none;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--color-brand-primary);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
  transition: background-color 0.15s ease;
}

.btn-view-all:hover {
  background: var(--color-brand-soft);
}

.group-label {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-ink-subtle);
}

.announcement-item {
  background: var(--color-canvas);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 10px 12px;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.announcement-item:hover {
  background: var(--color-brand-soft);
  border-color: var(--color-brand-border);
}

.item-icon {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-brand-primary);
  font-size: 0.78rem;
  background: var(--color-surface);
}
</style>
