<template>
  <button
    class="button no-border is-ghost"
    :class="[colorClass, size]"
    @click="navigateBack"
  >
    <span class="icon" v-if="icon">
      <ArrowLeft />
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
  return props.color ? `is-${props.color}` : 'is-primary';
});

const navigateBack = () => {
  if (window.history.state && window.history.state.back) {
    router.back();
  } else {
    router.push(props.fallbackRoute);
  }
};
</script>

<style scoped>
.button.no-border {
  border: none;
  background-color: transparent;
  box-shadow: none;
  color: var(--color-primary-500);
}

.button.no-border:hover {
  color: var(--color-primary-600);
  background-color: var(--color-bg-hover);
}
</style>
