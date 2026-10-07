<template>
  <nav class="navbar-header">
    <div class="header-titles">
      <div class="breadcrumb">
        <router-link to="/" class="home-link">
          <HomeSimpleDoor class="home-icon" :width="16" />
          <span>Home</span>
        </router-link>

        <span class="separator">/</span>

        <span class="module-subtitle">
          {{ moduleTitle }}
        </span>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { HomeSimpleDoor } from '@iconoir/vue';
import { getModuleByKey } from '@/config/modules';

defineEmits(['toggle-sidebar']);

const route = useRoute();

const moduleKey = computed(() => route.meta.moduleKey as string | undefined);

const moduleConfig = computed(() =>
  moduleKey.value ? getModuleByKey(moduleKey.value) : undefined
);

const moduleTitle = computed(() => moduleConfig.value?.title ?? 'Module');
</script>

<style scoped>
.navbar-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 28px 10px 5px 19px;
  background: transparent;
  position: relative;
}

.header-titles {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
}

.home-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #374151;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s ease;
}

.home-link:hover {
  color: #3273dc;
}
.separator {
  color: #9ca3af;
}

.module-subtitle {
  color: #6b7280;
  font-size: 0.875rem;
}
</style>
