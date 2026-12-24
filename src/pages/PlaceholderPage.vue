<template>
  <div class="flex min-h-[60vh] items-center justify-center px-4">
    <div
      class="w-full max-w-md rounded-2xl border border-dashed border-brand-border bg-surface px-10 py-12 text-center shadow-card"
    >
      <div
        class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand-action"
      >
        <i class="fas fa-hammer text-xl"></i>
      </div>
      <h2 class="font-display text-lg font-bold text-brand-primary">
        Under Construction
      </h2>
      <p class="mt-2 text-xs leading-relaxed text-ink-muted">
        This page is not yet implemented.<br />
        Create
        <code
          class="rounded bg-brand-soft px-1.5 py-0.5 text-[11px] font-semibold text-brand-action"
        >
          src/pages/{{ capModule }}/{{ capPage }}Page.vue
        </code>
        to get started.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}

const capModule = computed(() =>
  capitalize((route.meta.moduleKey as string) ?? '')
);
const capPage = computed(() => capitalize(route.path.split('/').pop() ?? ''));
</script>
