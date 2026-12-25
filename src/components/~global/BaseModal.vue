<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-brand-primary/35 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      @click.self="handleBackdropClick"
    >
      <div
        class="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-modal"
        :class="[sizeClass, scrollable ? 'max-h-[90vh]' : '']"
      >
        <header
          class="flex shrink-0 items-center justify-between border-b border-border px-5 py-4"
        >
          <div class="min-w-0 pr-3">
            <h2 class="font-display text-base font-bold text-brand-primary">
              {{ title }}
            </h2>
            <slot name="subtitle">
              <p v-if="subtitle" class="text-xs text-ink-muted">
                {{ subtitle }}
              </p>
            </slot>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
            @click="close"
          >
            <i class="fas fa-times text-sm" aria-hidden="true"></i>
          </button>
        </header>

        <div
          class="flex-1"
          :class="scrollable ? 'overflow-y-auto' : ''"
        >
          <slot />
        </div>

        <footer
          v-if="$slots.footer"
          class="flex shrink-0 items-center justify-end gap-2 border-t border-border bg-canvas px-5 py-3"
        >
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, watch } from 'vue';

type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-2xl',
};

const props = withDefaults(
  defineProps<{
    open: boolean;
    title: string;
    subtitle?: string;
    size?: ModalSize;
    scrollable?: boolean;
    closeOnBackdrop?: boolean;
  }>(),
  {
    subtitle: '',
    size: 'lg',
    scrollable: false,
    closeOnBackdrop: true,
  }
);

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void;
  (e: 'close'): void;
}>();

const sizeClass = computed(() => SIZE_CLASSES[props.size]);

const close = () => {
  emit('update:open', false);
  emit('close');
};

const handleBackdropClick = () => {
  if (!props.closeOnBackdrop) return;
  close();
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.open) {
    close();
  }
};

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeydown);
    } else {
      window.removeEventListener('keydown', handleKeydown);
    }
  },
  { immediate: true }
);

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>
