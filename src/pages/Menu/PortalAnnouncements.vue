<template>
  <div class="announcements-card">
    <div class="card-header">
      <div>
        <h2 class="card-title">Announcements</h2>
        <p class="card-sub">Latest updates and important information</p>
      </div>
      <button class="btn-view-all" @click="$emit('view-all')">
        View All <i class="fas fa-arrow-right"></i>
      </button>
    </div>

    <div class="announcements-list">
      <div
        v-for="(group, gIndex) in announcementGroups"
        :key="gIndex"
        class="announcement-group"
      >
        <span class="group-label">{{ group.label }}</span>
        <div
          v-for="(item, iIndex) in group.items"
          :key="iIndex"
          class="announcement-item"
        >
          <div class="item-icon">
            <i :class="item.icon || 'far fa-comment-alt'"></i>
          </div>
          <div class="item-content">
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-desc">{{ item.description }}</p>
          </div>
          <i v-if="item.hasArrow" class="fas fa-chevron-right item-arrow"></i>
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
            title: 'New Feature Release',
            description:
              'We are excited to introduce the new Attendance Report feature for easier tracking.',
            icon: 'far fa-comment-alt',
            hasArrow: true,
          },
          {
            title: 'System Maintenance',
            description:
              'HCEazy will be under schedule maintenance on 25 September 2026, 22:00 - 01:00 WIB.',
            icon: 'far fa-comment-alt',
            hasArrow: true,
          },
        ],
      },
      {
        label: '20/12/2026',
        items: [
          {
            title: 'Title',
            description: 'Description',
            icon: 'far fa-comment-alt',
            hasArrow: false,
          },
          {
            title: 'Title',
            description: 'Description',
            icon: 'far fa-comment-alt',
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
  background: #ffffff;
  border-radius: 16px;
  padding: 1.25rem 1.5rem;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.card-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #0f172a;
}

.card-sub {
  font-size: 0.75rem;
  color: #64748b;
}

.btn-view-all {
  background: none;
  border: none;
  font-size: 0.75rem;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.announcements-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.group-label {
  font-size: 0.7rem;
  color: #64748b;
  font-weight: 500;
  display: block;
  margin-bottom: 0.35rem;
}

.announcement-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: #f8fafc;
  border: 1px solid #f1f5f9;
  border-radius: 10px;
  padding: 0.6rem 0.85rem;
  margin-bottom: 0.4rem;
}

.item-icon {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #475569;
  font-size: 0.75rem;
  background: #ffffff;
}

.item-content {
  flex: 1;
}

.item-title {
  font-size: 0.75rem;
  font-weight: 700;
  color: #1e293b;
}

.item-desc {
  font-size: 0.675rem;
  color: #64748b;
  margin-top: 1px;
}

.item-arrow {
  font-size: 0.65rem;
  color: #94a3b8;
}
</style>
