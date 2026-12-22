<template>
  <div :class="resolvedColumnClass">
    <div class="mb-1.5">
      <label class="mb-1.5 block text-xs font-semibold text-ink-primary">
        {{ label }}
      </label>

      <div
        class="flex h-9 items-center overflow-hidden rounded-md border border-border bg-canvas px-3 text-sm"
      >
        <strong
          v-if="name"
          class="cursor-pointer truncate font-medium text-ink-primary underline decoration-border-strong underline-offset-2 transition-colors hover:text-brand-primary hover:decoration-brand-primary"
          @click="goToEmployee"
        >
          {{ name }}
        </strong>

        <span v-if="date" class="truncate tabular-nums text-ink-muted">
          {{ name ? `, ${formattedDate}` : formattedDate }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { resolveFieldColumnClass } from '@/utils/gridColumn';

const props = defineProps<{
  label: string;
  name?: string | null;
  date?: string | null | Date | number;
  columnClass?: string;
}>();

const router = useRouter();
const resolvedColumnClass = computed(() =>
  resolveFieldColumnClass(props.columnClass)
);

const goToEmployee = async () => {
  router.push({
    name: 'employment-detail',
  });
};

const formattedDate = computed(() => {
  if (!props.date) return '';
  const d = new Date(props.date);

  const dateString = d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return dateString.replace(/pukul/gi, '').replace(/\s+/g, ' ').trim();
});
</script>
