<template>
  <div class="announcements-card flex h-full flex-col">
    <div class="mb-4 flex items-start justify-between border-b border-border/80 pb-3.5">
      <div>
        <h2 class="font-display text-base font-bold text-brand-primary">
          Announcements
        </h2>
        <p class="mt-0.5 text-xs text-ink-muted">
          Latest updates and important information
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
      <div v-for="(group, gIndex) in announcementGroups" :key="gIndex">
        <span class="group-label mb-2 block">{{ group.label }}</span>
        <div class="space-y-2.5">
          <div
            v-for="(item, iIndex) in group.items"
            :key="iIndex"
            class="announcement-item flex items-center gap-3"
          >
            <div
              class="item-icon shrink-0"
              :class="getToneClass(item.tone, gIndex * 2 + iIndex)"
            >
              <i :class="item.icon || 'far fa-bell'"></i>
            </div>
            <div class="min-w-0 flex-1">
              <h3 class="truncate text-xs font-bold text-ink-primary">
                {{ item.title }}
              </h3>
              <p class="mt-0.5 line-clamp-2 text-[11px] leading-snug text-ink-muted">
                {{ item.description }}
              </p>
            </div>
            <i
              v-if="item.hasArrow !== false"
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
  tone?: 'blue' | 'yellow' | 'peach' | 'sky';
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
            title: 'New Feature Release',
            description:
              'We are excited to introduce the new Attendance Report feature for easier tracking.',
            icon: 'fas fa-sparkles',
            tone: 'blue',
            hasArrow: true,
          },
          {
            title: 'System Maintenance',
            description:
              'HC Daily will be under scheduled maintenance on 25 September 2026, 22:00–01:00 WIB.',
            icon: 'fas fa-wrench',
            tone: 'yellow',
            hasArrow: true,
          },
        ],
      },
      {
        label: '20/09/2026',
        items: [
          {
            title: 'Q3 Performance Review Cycle',
            description:
              'Self-assessment submissions for all permanent staff close on 30 September 2026.',
            icon: 'far fa-clipboard',
            tone: 'peach',
            hasArrow: true,
          },
          {
            title: 'Updated BPJS & Tax Guidelines',
            description:
              'Review the 2026 payroll deduction summary inside the Payroll module.',
            icon: 'far fa-file-lines',
            tone: 'sky',
            hasArrow: true,
          },
        ],
      },
    ],
  }
);

const TONE_PALETTE = [
  'bg-[#EBF3FF] text-[#0056B3]',
  'bg-[#FEF3C7] text-[#B45309]',
  'bg-[#FFEDD5] text-[#C2410C]',
  'bg-[#E0F2FE] text-[#0284C7]',
];

const getToneClass = (tone?: AnnouncementItem['tone'], idx = 0) => {
  switch (tone) {
    case 'blue':
      return TONE_PALETTE[0];
    case 'yellow':
      return TONE_PALETTE[1];
    case 'peach':
      return TONE_PALETTE[2];
    case 'sky':
      return TONE_PALETTE[3];
    default:
      return TONE_PALETTE[idx % TONE_PALETTE.length];
  }
};

defineEmits<{
  (e: 'view-all'): void;
}>();
</script>

<style scoped>
.announcements-card {
  background: var(--color-surface);
  border-radius: 18px;
  padding: 22px 24px;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-card);
}

.btn-view-all {
  background: transparent;
  border: none;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--color-brand-action);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
  transition: background-color 0.15s ease;
}

.btn-view-all:hover {
  background: var(--color-brand-soft);
}

.group-label {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-ink-secondary);
}

.announcement-item {
  background: #f6f9fd;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 11px 13px;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.announcement-item:hover {
  background: var(--color-brand-soft);
  border-color: var(--color-brand-border);
}

.item-icon {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
}
</style>
