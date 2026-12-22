<template>
  <div
    class="flex min-h-[300px] w-full flex-col items-center justify-center px-6 py-14 text-center"
  >
    <div class="empty-emblem mb-5 flex items-center justify-center">
      <div class="empty-emblem-inner flex items-center justify-center">
        <Folder width="26" height="26" class="text-brand-primary" />
      </div>
    </div>

    <p class="font-display mb-1.5 text-base font-bold text-ink-primary">
      {{ title }}
    </p>
    <p class="max-w-sm text-xs leading-relaxed text-ink-muted">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { Folder } from '@iconoir/vue';

defineProps({
  title: {
    type: String,
    default: 'No Data Available',
  },
  description: {
    type: String,
    default:
      'There are no records matching your current view. Try adjusting your filters or create a new entry.',
  },
  imageUrl: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>
.empty-emblem {
  width: 80px;
  height: 80px;
  border-radius: 24px;
  background: linear-gradient(
    145deg,
    var(--color-brand-soft) 0%,
    rgba(238, 242, 255, 0.35) 100%
  );
  border: 1px solid var(--color-brand-border);
  box-shadow: 0 10px 24px -10px rgba(79, 70, 229, 0.22);
}

.empty-emblem-inner {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-card);
}
</style>
