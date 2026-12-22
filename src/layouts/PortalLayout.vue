<template>
  <div class="portal-layout-root min-h-screen">
    <NavbarComponent />

    <main class="mx-auto w-full max-w-[1400px] px-4 pb-14 pt-6 sm:px-8">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user/user-store';
import { onMounted } from 'vue';
import NavbarComponent from '@/components/~global/NavbarComponent.vue';

const userStore = useUserStore();

onMounted(() => {
  if (!userStore.user) {
    // userStore.loadMyProfile();
  }
});
</script>

<style scoped>
.portal-layout-root {
  background:
    radial-gradient(
      900px circle at 15% -10%,
      rgba(99, 102, 241, 0.08),
      transparent 55%
    ),
    radial-gradient(
      700px circle at 85% 0%,
      rgba(124, 58, 237, 0.06),
      transparent 50%
    ),
    var(--color-canvas);
}
</style>
