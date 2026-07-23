<template>
  <section class="menu-page">
    <div class="menu-header">
      <h1 class="menu-title">Select a Module</h1>
      <p class="menu-subtitle">Choose a module below to get started</p>
    </div>

    <div class="menu-grid">
      <button
        v-for="module in modules"
        :key="module.key"
        class="menu-item"
        @click="goTo(module.basePath)"
      >
        <div class="icon-wrap">
          <i :class="module.icon"></i>
        </div>

        <div class="menu-info">
          <span class="menu-name">
            {{ module.title }}
          </span>
          <span class="menu-desc">
            {{ module.description }}
          </span>
        </div>

        <i class="fas fa-chevron-right arrow"></i>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { computed } from 'vue';
import { getAccessibleModules } from '@/config/modules';

const router = useRouter();

const modules = computed(() => getAccessibleModules());

const goTo = (path: string) => {
  router.push(path);
};
</script>

<style scoped>
.menu-page {
  padding: 24px;
}

.menu-header {
  margin-bottom: 24px;
}

.menu-title {
  font-size: 20px;
  font-weight: 700;
  color: #1e1e2e;
  margin-bottom: 4px;
}

.menu-subtitle {
  font-size: 13px;
  color: #6c7086;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 12px 14px;

  background: white;
  border: 1px solid #eceef5;
  border-radius: 10px;

  cursor: pointer;
  text-align: left;

  transition: 0.2s ease;
}

.menu-item:hover {
  border-color: #89b4fa;
  background: #f8faff;
}

.icon-wrap {
  width: 36px;
  height: 36px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 8px;
  background: #eef5ff;

  color: #4c8bf5;
}

.icon-wrap i {
  font-size: 16px;
}

.menu-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.menu-name {
  font-size: 13px;
  font-weight: 600;
  color: #252535;
}

.menu-desc {
  font-size: 11px;
  color: #7c8195;
  margin-top: 2px;
}

.arrow {
  font-size: 11px;
  color: #b5b8c5;
  transition: 0.2s;
}

.menu-item:hover .arrow {
  color: #4c8bf5;
  transform: translateX(3px);
}
</style>
