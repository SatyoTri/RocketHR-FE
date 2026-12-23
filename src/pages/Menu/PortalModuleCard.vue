<template>
  <div
    class="flex min-h-[148px] flex-col justify-between rounded-2xl border border-border bg-surface p-4.5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-border hover:shadow-card-hover"
  >
    <div class="flex items-start gap-3">
      <div
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-action"
      >
        <component
          v-if="typeof icon !== 'string'"
          :is="icon"
          :width="20"
          :height="20"
        />
        <i v-else :class="icon" class="text-base"></i>
      </div>
      <div class="min-w-0 flex-1">
        <h3 class="font-display text-sm font-bold text-brand-primary line-clamp-1">
          {{ title }}
        </h3>
        <p class="mt-1 text-xs leading-snug text-ink-muted line-clamp-2">
          {{ description }}
        </p>
      </div>
    </div>

    <Button
      color="primary"
      size="small"
      fullwidth
      class="mt-5"
      @click="$emit('open')"
    >
      Open
    </Button>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue';
import Button from '@/components/~global/Button.vue';

defineProps<{
  title: string;
  description: string;
  icon: Component | string;
}>();

defineEmits<{
  (e: 'open'): void;
}>();
</script>
