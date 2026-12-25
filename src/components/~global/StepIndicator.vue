<template>
  <nav
    class="rounded-2xl border border-border bg-surface p-4 shadow-card"
    aria-label="Progress steps"
  >
    <div class="grid gap-3" :class="gridClass">
      <component
        :is="clickable ? 'button' : 'div'"
        v-for="item in steps"
        :key="item.step"
        :type="clickable ? 'button' : undefined"
        class="flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all"
        :class="[
          clickable ? 'cursor-pointer' : '',
          stepCardClass(item.step),
        ]"
        @click="clickable && $emit('select', item.step)"
      >
        <span
          class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
          :class="stepCircleClass(item.step)"
        >
          <i
            v-if="currentStep > item.step"
            class="fas fa-check text-[10px]"
            aria-hidden="true"
          ></i>
          <span v-else>{{ item.step }}</span>
        </span>
        <div class="min-w-0">
          <p class="truncate text-xs font-bold">{{ item.title }}</p>
          <p v-if="item.subtitle" class="truncate text-[10px] opacity-80">
            {{ item.subtitle }}
          </p>
        </div>
      </component>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue';

export interface StepIndicatorItem {
  step: number;
  title: string;
  subtitle?: string;
}

const props = withDefaults(
  defineProps<{
    steps: StepIndicatorItem[];
    currentStep: number;
    clickable?: boolean;
    columns?: 2 | 3 | 4;
  }>(),
  {
    clickable: false,
    columns: 4,
  }
);

defineEmits<{
  (e: 'select', step: number): void;
}>();

const gridClass = computed(() => {
  if (props.columns === 3) return 'grid-cols-1 sm:grid-cols-3';
  if (props.columns === 2) return 'grid-cols-1 sm:grid-cols-2';
  return 'grid-cols-2 sm:grid-cols-4';
});

const stepCardClass = (step: number) => {
  if (props.currentStep === step) {
    return 'border-brand-primary bg-brand-soft/60 text-brand-primary';
  }
  if (props.currentStep > step) {
    return 'border-semantic-success-border bg-semantic-success-soft/50 text-semantic-success-ink';
  }
  return props.clickable
    ? 'border-border bg-canvas text-ink-muted hover:border-border-strong'
    : 'border-border bg-canvas text-ink-muted';
};

const stepCircleClass = (step: number) => {
  if (props.currentStep === step) return 'bg-brand-primary text-white';
  if (props.currentStep > step) return 'bg-semantic-success text-white';
  return 'bg-surface-subtle text-ink-muted';
};
</script>
