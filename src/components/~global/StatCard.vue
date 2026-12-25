<template>
  <div :class="cardClass" @click="handleClick">
    <div class="flex items-center justify-between gap-2">
      <p :class="labelClass">{{ label }}</p>
      <span
        v-if="icon"
        class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
        :class="iconWrapClass"
      >
        <i :class="[icon, 'text-sm']" aria-hidden="true"></i>
      </span>
    </div>

    <p :class="valueClass">
      {{ value }}
      <span
        v-if="secondaryValue"
        class="text-base font-bold text-ink-subtle"
      >
        {{ secondaryValue }}
      </span>
    </p>

    <p v-if="hint" class="mt-1 text-[11px] text-ink-muted">
      {{ hint }}
    </p>

    <slot name="footer" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

export type StatCardTone = 'primary' | 'action' | 'success' | 'warning' | 'danger';
type StatCardSize = 'md' | 'lg';

const VALUE_TONE_CLASSES: Record<StatCardTone, string> = {
  primary: 'text-brand-primary',
  action: 'text-brand-action',
  success: 'text-semantic-success-ink',
  warning: 'text-semantic-warning-ink',
  danger: 'text-semantic-danger-ink',
};

const ICON_TONE_CLASSES: Record<StatCardTone, string> = {
  primary: 'bg-brand-soft text-brand-primary',
  action: 'bg-brand-soft text-brand-action',
  success: 'bg-semantic-success-soft text-semantic-success-ink',
  warning: 'bg-semantic-warning-soft text-semantic-warning-ink',
  danger: 'bg-semantic-danger-soft text-semantic-danger-ink',
};

const props = withDefaults(
  defineProps<{
    label: string;
    value: string | number;
    secondaryValue?: string;
    hint?: string;
    icon?: string;
    tone?: StatCardTone;
    size?: StatCardSize;
    clickable?: boolean;
  }>(),
  {
    secondaryValue: '',
    hint: '',
    icon: '',
    tone: 'primary',
    size: 'lg',
    clickable: false,
  }
);

const emit = defineEmits<{
  (e: 'click'): void;
}>();

const cardClass = computed(() => [
  'border border-border bg-surface shadow-card',
  props.size === 'lg' ? 'rounded-2xl p-5' : 'rounded-xl p-4',
  props.clickable
    ? 'cursor-pointer transition-colors hover:border-brand-primary/40'
    : '',
]);

const labelClass = computed(() =>
  props.size === 'lg'
    ? 'text-xs font-semibold text-ink-muted'
    : 'text-[11px] font-semibold text-ink-muted'
);

const valueClass = computed(() => [
  'font-display font-extrabold tabular-nums',
  props.size === 'lg' ? 'mt-2 text-3xl' : 'mt-1 text-2xl',
  VALUE_TONE_CLASSES[props.tone],
]);

const iconWrapClass = computed(() => ICON_TONE_CLASSES[props.tone]);

const handleClick = () => {
  if (!props.clickable) return;
  emit('click');
};
</script>
