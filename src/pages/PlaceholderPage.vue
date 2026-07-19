<template>
  <div class="placeholder-page">
    <div class="placeholder-card">
      <div class="placeholder-icon">
        <i class="fas fa-hammer"></i>
      </div>
      <h2 class="placeholder-title">Under Construction</h2>
      <p class="placeholder-desc">
        This page is not yet implemented.<br />
        Create
        <code>src/pages/{{ capModule }}/{{ capPage }}Page.vue</code> to get
        started.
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

<style scoped>
.placeholder-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
}

.placeholder-card {
  text-align: center;
  padding: 48px 40px;
  background: #fff;
  border-radius: 16px;
  border: 1.5px dashed #e8eaf0;
  max-width: 480px;
}

.placeholder-icon {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #89b4fa22, #cba6f722);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.placeholder-icon i {
  font-size: 26px;
  background: linear-gradient(135deg, #89b4fa, #cba6f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.placeholder-title {
  font-size: 18px;
  font-weight: 700;
  color: #1e1e2e;
  margin: 0 0 10px;
}

.placeholder-desc {
  font-size: 13.5px;
  color: #6c7086;
  line-height: 1.6;
  margin: 0;
}

code {
  background: #f0f2f8;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
  color: #89b4fa;
}
</style>
