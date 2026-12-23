<template>
  <div class="collapsible-card mb-5">
    <div
      class="card-header-custom clickable-header flex items-center justify-between px-5 py-4"
      @click="isOpen = !isOpen"
    >
      <div class="flex items-center gap-3 min-w-0">
        <div
          class="section-icon-badge flex shrink-0 items-center justify-center"
          :class="badgeToneClass"
        >
          <i :class="resolvedIcon" class="text-xs"></i>
        </div>
        <div class="min-w-0">
          <h3 class="header-title truncate">{{ title }}</h3>
          <p
            v-if="description && description !== 'Description'"
            class="mt-0.5 truncate text-xs text-ink-muted"
          >
            {{ description }}
          </p>
        </div>
      </div>

      <div class="header-actions shrink-0">
        <div @click.stop>
          <slot name="header-actions"></slot>
        </div>
        <span class="chevron-btn inline-flex items-center justify-center">
          <i
            class="fas fa-chevron-up arrow-icon"
            :class="{ 'is-closed': !isOpen }"
          ></i>
        </span>
      </div>
    </div>

    <div v-show="isOpen" class="card-content-custom px-5 pb-5 pt-4">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

type BadgeTone = 'blue' | 'sky' | 'amber' | 'emerald' | 'yellow' | 'slate';

const props = defineProps<{
  title: string;
  description?: string;
  defaultOpen?: boolean;
  icon?: string;
  tone?: BadgeTone;
}>();

const isOpen = ref(props.defaultOpen ?? true);

const autoStyle = computed<{ icon: string; tone: BadgeTone }>(() => {
  const t = props.title.toLowerCase();
  if (t.includes('contact') || t.includes('identity') || t.includes('document')) {
    return { icon: 'far fa-address-card', tone: 'sky' };
  }
  if (t.includes('office') || t.includes('employment') || t.includes('work')) {
    return { icon: 'fas fa-briefcase', tone: 'amber' };
  }
  if (t.includes('bank') || t.includes('payroll') || t.includes('insurance')) {
    return { icon: 'fas fa-building-columns', tone: 'emerald' };
  }
  if (t.includes('emergency')) {
    return { icon: 'fas fa-phone-volume', tone: 'yellow' };
  }
  if (t.includes('driving') || t.includes('passport')) {
    return { icon: 'fas fa-id-card', tone: 'sky' };
  }
  if (t.includes('system') || t.includes('history')) {
    return { icon: 'fas fa-clock-rotate-left', tone: 'slate' };
  }
  return { icon: 'far fa-user', tone: 'blue' };
});

const resolvedIcon = computed(() => props.icon || autoStyle.value.icon);

const badgeToneClass = computed(() => {
  const tone = props.tone || autoStyle.value.tone;
  switch (tone) {
    case 'sky':
      return 'bg-[#E0F2FE] text-[#0284C7]';
    case 'amber':
      return 'bg-[#FFEDD5] text-[#D97706]';
    case 'emerald':
      return 'bg-[#DCFCE7] text-[#15803D]';
    case 'yellow':
      return 'bg-[#FEF3C7] text-[#B45309]';
    case 'slate':
      return 'bg-[#F1F5F9] text-[#475569]';
    default:
      return 'bg-[#EBF3FF] text-[#0056B3]';
  }
});
</script>

<style scoped>
.collapsible-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.clickable-header {
  cursor: pointer;
  user-select: none;
  transition: background-color 0.15s ease;
}

.clickable-header:hover {
  background-color: var(--color-surface-hover);
}

.section-icon-badge {
  width: 30px;
  height: 30px;
  border-radius: 8px;
}

.header-title {
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--color-ink-primary);
  margin: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.chevron-btn {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  color: var(--color-ink-muted);
  transition: background-color 0.15s ease, color 0.15s ease;
}

.clickable-header:hover .chevron-btn {
  background-color: var(--color-surface-subtle);
  color: var(--color-ink-primary);
}

.arrow-icon {
  font-size: 0.78rem;
  transition: transform 0.25s ease;
}

.arrow-icon.is-closed {
  transform: rotate(180deg);
}

.card-content-custom {
  border-top: 1px solid var(--color-surface-subtle);
}
</style>
