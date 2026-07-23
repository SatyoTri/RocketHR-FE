<template>
  <div class="layout-root">
    <NavbarComponent />

    <main class="section">
      <div class="container">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user/user-store';
import { onMounted } from 'vue';
import NavbarComponent from '@/components/~global/NavbarComponent.vue';

const { loadMyProfile, loadMyPermission } = useUserStore();

onMounted(() => {
  loadMyPermission();
});
</script>

<style scoped>
.layout-root {
  min-height: 100vh;
}
</style>
