<template>
  <nav
    class="mx-auto flex w-full max-w-[820px] flex-col items-start justify-center gap-3 px-4 py-5 md:flex-row md:items-center md:gap-6 md:py-7"
    aria-label="Import steps"
  >
    <template v-for="(item, index) in steps" :key="item.step">
      <div
        class="flex shrink-0 items-start gap-2.5 transition-opacity duration-150"
        :class="canClickStep(item.step) ? 'cursor-pointer hover:opacity-80' : ''"
        :role="canClickStep(item.step) ? 'button' : undefined"
        :tabindex="canClickStep(item.step) ? 0 : undefined"
        @click="handleStepClick(item.step)"
        @keydown.enter.prevent="handleStepClick(item.step)"
      >
        <span
          class="text-3xl leading-none font-bold tracking-tight tabular-nums"
          :class="
            item.step <= currentStep ? 'text-brand-primary' : 'text-ink-subtle'
          "
        >
          {{ item.code }}
        </span>
        <div class="flex max-w-none flex-col gap-0.5 md:max-w-[150px]">
          <span
            class="text-sm leading-tight font-semibold"
            :class="
              item.step <= currentStep ? 'text-ink-primary' : 'text-ink-muted'
            "
          >
            {{ item.title }}
          </span>
          <span
            class="text-xs leading-snug"
            :class="
              item.step <= currentStep ? 'text-brand-hover' : 'text-ink-subtle'
            "
          >
            {{ item.subtitle }}
          </span>
        </div>
      </div>

      <div
        v-if="index < steps.length - 1"
        class="ml-4 h-5 w-0.5 rounded-full transition-colors duration-200 md:ml-0 md:h-0.5 md:min-w-[48px] md:flex-1"
        :class="currentStep > item.step ? 'bg-brand-primary' : 'bg-border-strong'"
        aria-hidden="true"
      />
    </template>
  </nav>
</template>

<script setup lang="ts">
import {
  DEFAULT_IMPORT_STEPS,
  type ImportStepItem,
  type ImportWizardStep,
} from './types';

const props = withDefaults(
  defineProps<{
    currentStep: ImportWizardStep;
    steps?: ImportStepItem[];
    clickableSteps?: ImportWizardStep[];
  }>(),
  {
    steps: () => DEFAULT_IMPORT_STEPS,
    clickableSteps: () => [],
  }
);

const emit = defineEmits<{
  select: [step: ImportWizardStep];
}>();

function canClickStep(step: ImportWizardStep): boolean {
  return props.clickableSteps.includes(step) && step !== props.currentStep;
}

function handleStepClick(step: ImportWizardStep): void {
  if (canClickStep(step)) {
    emit('select', step);
  }
}
</script>
