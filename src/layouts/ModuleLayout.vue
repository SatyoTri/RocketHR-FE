<template>
  <div class="module-layout">
    <NavbarModule @toggle-sidebar="toggleSidebar" />

    <div class="module-body">
      <SidebarModule
        :module-title="moduleConfig?.title ?? 'Module'"
        :module-icon="moduleConfig?.icon ?? 'fas fa-th'"
        :items="moduleConfig?.sidebar ?? []"
        :is-open="isSidebarOpen"
      />

      <main class="module-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import NavbarModule from '@/components/~global/NavbarModule.vue';
import SidebarModule from '@/components/~global/SidebarModule.vue';
import { getModuleByKey } from '@/config/modules';

const route = useRoute();

const moduleConfig = computed(() => {
  const key = route.meta.moduleKey as string | undefined;
  return key ? getModuleByKey(key) : undefined;
});

const isSidebarOpen = ref(true);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};
</script>

<style scoped>
.module-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.module-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.module-content {
  flex: 1;
  overflow-y: auto;
  padding: 28px 32px;
  min-height: calc(100vh - 52px);
}
</style>
