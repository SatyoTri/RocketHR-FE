<template>
  <button class="button no-border" :class="[color, size]" @click="navigateBack">
    <span class="icon" v-if="icon">
      <i :class="icon"></i>
    </span>
  </button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const props = defineProps({
  label: {
    type: String,
    default: 'Back',
  },
  color: {
    type: String,
    default: 'is-white',
  },
  size: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: 'fas fa-arrow-left',
  },
  fallbackRoute: {
    type: [String, Object],
    default: '/',
  },
});

const router = useRouter();

const navigateBack = () => {
  if (window.history.state && window.history.state.back) {
    router.back();
  } else {
    router.push(props.fallbackRoute);
  }
};
</script>
