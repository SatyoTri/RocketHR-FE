<template>
  <nav class="import-stepper" aria-label="Import steps">
    <template v-for="(item, index) in steps" :key="item.step">
      <div
        class="stepper-item"
        :class="{
          'is-active': item.step === currentStep,
          'is-completed': item.step < currentStep,
          'is-clickable': canClickStep(item.step),
        }"
        :role="canClickStep(item.step) ? 'button' : undefined"
        :tabindex="canClickStep(item.step) ? 0 : undefined"
        @click="handleStepClick(item.step)"
        @keydown.enter.prevent="handleStepClick(item.step)"
      >
        <span class="stepper-code">{{ item.code }}</span>
        <div class="stepper-meta">
          <span class="stepper-title">{{ item.title }}</span>
          <span class="stepper-subtitle">{{ item.subtitle }}</span>
        </div>
      </div>

      <div
        v-if="index < steps.length - 1"
        class="stepper-connector"
        :class="{ 'is-completed': currentStep > item.step }"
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

<style scoped lang="scss">
.import-stepper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  padding: 1.5rem 1rem 2rem;
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
}

.stepper-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  flex-shrink: 0;
  color: var(--color-grey-600);
  transition: color 0.2s ease, opacity 0.2s ease;

  &.is-clickable {
    cursor: pointer;

    &:hover {
      opacity: 0.85;
    }
  }

  &.is-active,
  &.is-completed {
    .stepper-code,
    .stepper-title {
      color: var(--color-green-700);
    }

    .stepper-subtitle {
      color: var(--color-green-600);
    }
  }
}

.stepper-code {
  font-size: 2rem;
  font-weight: var(--font-weight-bold);
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--color-grey-600);
}

.stepper-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  max-width: 145px;
}

.stepper-title {
  font-size: var(--font-size-s1);
  font-weight: var(--font-weight-semibold);
  line-height: 1.2;
  color: var(--color-grey-700);
}

.stepper-subtitle {
  font-size: var(--font-size-c2);
  line-height: 1.3;
  color: var(--color-grey-500);
}

.stepper-connector {
  flex: 1;
  min-width: 48px;
  height: 2px;
  background-color: var(--color-grey-400);
  border-radius: 999px;
  transition: background-color 0.25s ease;

  &.is-completed {
    background-color: var(--color-green-600);
  }
}

@media screen and (max-width: 768px) {
  .import-stepper {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 1rem 0 1.25rem;
  }

  .stepper-meta {
    max-width: none;
  }

  .stepper-connector {
    width: 2px;
    min-width: 2px;
    height: 20px;
    margin-left: 1rem;
  }
}
</style>
