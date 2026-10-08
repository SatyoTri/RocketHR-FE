<template>
  <div class="search-layout">
    <main class="search-layout-content">
      <div v-if="userStore.loadingPermission" class="permission-loading">
        <span class="icon is-large has-text-grey-light">
          <i class="fas fa-spinner fa-spin fa-2x"></i>
        </span>
      </div>

      <router-view v-else />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user/user-store';

const userStore = useUserStore();
</script>

<style scoped>
.search-layout {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;
  overflow: hidden;
}

.search-layout-content {
  flex: 1;
  width: 100%;
  height: 100%;
  overflow-y: auto;
}

.permission-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 300px;
}
</style>
