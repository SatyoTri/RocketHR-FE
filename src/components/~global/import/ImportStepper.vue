<template>
  <StepIndicator
    :steps="mappedSteps"
    :current-step="currentStep"
    :columns="3"
    :clickable="clickableSteps.length > 0"
    @select="handleStepClick"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import StepIndicator, {
  type StepIndicatorItem,
} from '@/components/~global/StepIndicator.vue';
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

const mappedSteps = computed<StepIndicatorItem[]>(() =>
  props.steps.map((item) => ({
    step: item.step,
    title: `${item.code} ${item.title}`,
    subtitle: item.subtitle,
  }))
);

function handleStepClick(step: number): void {
  const wizardStep = step as ImportWizardStep;
  if (
    props.clickableSteps.includes(wizardStep) &&
    wizardStep !== props.currentStep
  ) {
    emit('select', wizardStep);
  }
}
</script>
