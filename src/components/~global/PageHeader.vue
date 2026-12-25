<template>
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div class="min-w-0">
      <component :is="headingTag" :class="headingClass">
        {{ title }}
      </component>
      <p v-if="subtitle" class="mt-0.5 text-xs text-ink-muted">
        {{ subtitle }}
      </p>
    </div>
    <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

type PageHeaderSize = 'md' | 'lg';

const props = withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    size?: PageHeaderSize;
  }>(),
  {
    subtitle: '',
    size: 'lg',
  }
);

const headingTag = computed(() => (props.size === 'lg' ? 'h1' : 'h2'));

const headingClass = computed(() =>
  props.size === 'lg'
    ? 'font-display text-2xl font-bold tracking-tight text-brand-primary'
    : 'font-display text-lg font-bold text-ink-primary'
);
</script>
