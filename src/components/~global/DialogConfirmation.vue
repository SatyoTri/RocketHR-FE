<template>
  <Transition name="fade">
    <div
      v-if="state.isOpen"
      class="fixed inset-0 z-[9999] flex items-center justify-center bg-ink-primary/40 p-4 backdrop-blur-xs"
      @click.self="cancel"
    >
      <div
        class="flex w-full max-w-sm flex-col gap-5 rounded-xl border border-border bg-surface p-6 text-center shadow-modal"
      >
        <!-- Header / Text Info -->
        <div class="space-y-1.5">
          <h3
            v-if="state.title"
            class="text-base font-semibold text-ink-primary"
          >
            {{ state.title }}
          </h3>
          <p
            v-if="state.message"
            class="text-sm leading-relaxed text-ink-secondary"
          >
            {{ state.message }}
          </p>
        </div>

        <!-- Optional Dynamic Input -->
        <div v-if="state.showInput" class="flex flex-col gap-1.5 text-left">
          <input
            v-model="state.inputValue"
            type="text"
            class="h-9 w-full rounded-md border border-border bg-surface px-3 text-sm text-ink-primary placeholder:text-ink-subtle transition-colors focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-ring/25"
            :placeholder="state.inputPlaceholder || 'Tulis disini...'"
          />
          <p v-if="state.inputHint" class="text-xs text-ink-muted">
            {{ state.inputHint }}
          </p>
        </div>

        <!-- Footer / Action Buttons -->
        <div
          class="flex w-full gap-2.5"
          :class="state.verticalButtons ? 'flex-col-reverse' : 'flex-row'"
        >
          <button
            v-if="state.cancelText"
            type="button"
            class="flex-1 cursor-pointer rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring/40"
            @click="cancel"
          >
            {{ state.cancelText }}
          </button>

          <button
            v-if="state.confirmText"
            type="button"
            class="flex-1 cursor-pointer rounded-md border px-4 py-2 text-sm font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring/40"
            :class="getConfirmButtonClass(state.type)"
            @click="accept"
          >
            {{ state.confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

const { state, accept, cancel } = useConfirmDialog();

const getConfirmButtonClass = (type?: string) => {
  if (!type) {
    return 'border-brand-primary bg-brand-primary hover:bg-brand-hover';
  }
  if (type.includes('danger')) {
    return 'border-semantic-danger bg-semantic-danger hover:bg-semantic-danger-hover';
  }
  if (type.includes('warning')) {
    return 'border-semantic-warning bg-semantic-warning hover:bg-semantic-warning-hover';
  }
  if (type.includes('success')) {
    return 'border-semantic-success bg-semantic-success hover:bg-semantic-success-hover';
  }
  return 'border-brand-primary bg-brand-primary hover:bg-brand-hover';
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
