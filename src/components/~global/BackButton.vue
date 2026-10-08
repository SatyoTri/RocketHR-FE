<template>
  <button
    class="button no-border is-ghost"
    :class="[color, size]"
    @click="navigateBack"
  >
    <span class="icon" v-if="icon">
      <i :class="icon"></i>
    </span>
    <span v-if="label">{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: 'primary',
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

<style scoped>
/* Opsional: jika butuh menghapus background & border secara tegas tanpa hover effect berlebih */
.button.no-border {
  border: none;
  background-color: transparent;
  box-shadow: none;
}
</style>
