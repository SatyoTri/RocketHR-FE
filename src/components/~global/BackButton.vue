<template>
  <button
    type="button"
    class="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-surface font-medium shadow-2xs transition-colors duration-150 hover:border-brand-border hover:bg-brand-soft hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring/40 cursor-pointer"
    :class="[colorClass, sizeClass]"
    @click="navigateBack"
  >
    <span v-if="icon" class="inline-flex items-center justify-center shrink-0">
      <ArrowLeft :width="18" :height="18" />
    </span>
    <span v-if="label">{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowLeft } from '@iconoir/vue';

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: '',
  },
  size: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: 'iconoir-arrow-left',
  },
  fallbackRoute: {
    type: [String, Object],
    default: '/',
  },
});

const router = useRouter();

const colorClass = computed(() => {
  switch (props.color) {
    case 'danger':
      return 'text-semantic-danger-ink hover:bg-semantic-danger-soft';
    case 'primary':
      return 'text-brand-primary hover:text-brand-hover hover:bg-brand-soft';
    default:
      return 'text-ink-secondary hover:text-ink-primary';
  }
});

const sizeClass = computed(() => {
  switch (props.size) {
    case 'is-small':
    case 'small':
      return 'h-8 px-2 text-xs';
    case 'is-large':
    case 'large':
      return 'h-10 px-3 text-base';
    default:
      return 'h-9 px-2.5 text-sm';
  }
});

const navigateBack = () => {
  if (window.history.state && window.history.state.back) {
    router.back();
  } else {
    router.push(props.fallbackRoute);
  }
};
</script>
