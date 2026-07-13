<template>
  <section class="hero is-fullheight has-background-light">
    <img :src="bgImage" alt="Background" class="background-image" />

    <div class="hero-body">
      <div class="container">
        <router-view v-slot="{ Component }">
          <div class="columns is-centered">
            <div class="column is-4-desktop is-11-mobile">
              <div class="box">
                <transition name="fade-transform" mode="out-in">
                  <component :is="Component" />
                </transition>
              </div>
            </div>
          </div>
        </router-view>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import bgImage from '@/assets/images (1).png';
</script>

<style scoped>
.background-image {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.hero-body {
  position: relative;
  z-index: 1;
}
</style>
