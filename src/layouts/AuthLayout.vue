<template>
  <section class="auth-layout">
    <!-- LEFT -->
    <div class="left-wrapper is-hidden-mobile">
      <div class="left-panel">
        <img :src="bgImage" alt="HCEazy Admin" class="background-image" />

        <div class="left-overlay"></div>

        <div class="left-content">
          <div></div>

          <div class="left-footer">
            <div>
              <h1 class="brand-title">
                <span class="has-text-weight-bold">HCEazy</span>
                <span class="has-text-weight-light">Admin</span>
              </h1>

              <p class="brand-subtitle">Human Capital Information System</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- RIGHT -->
    <div class="right-panel">
      <router-view v-slot="{ Component }">
        <transition name="fade-transform" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
  </section>
</template>

<script setup lang="ts">
import bgImage from '@/assets/Container.png';
</script>

<style scoped>
.auth-layout {
  display: flex;
  width: 100%;
  min-height: 100vh;
  padding: 20px;
  background: #ffffff;
  overflow: hidden;
}

/* =====================================================
   LEFT WRAPPER
===================================================== */

.left-wrapper {
  width: 50%;

  min-height: calc(100vh - 40px);

  box-sizing: border-box;
}

/* =====================================================
   LEFT IMAGE PANEL
===================================================== */

.left-panel {
  position: relative;

  width: 100%;
  height: calc(100vh - 40px);

  overflow: hidden;

  border-radius: 20px;

  background: #172033;
}

.background-image {
  position: absolute;

  inset: 0;

  width: 100%;
  height: 100%;

  object-fit: cover;

  z-index: 0;
}

.left-overlay {
  position: absolute;

  inset: 0;

  z-index: 1;

  background: linear-gradient(
    180deg,
    rgba(7, 22, 39, 0.05) 0%,
    rgba(7, 22, 39, 0.18) 40%,
    rgba(7, 22, 39, 0.82) 100%
  );
}

.left-content {
  position: relative;

  z-index: 2;

  display: flex;
  flex-direction: column;

  justify-content: space-between;

  width: 100%;
  height: 100%;

  padding: 48px;

  box-sizing: border-box;
}

/* BRAND */

.brand-title {
  margin: 0;

  color: #ffffff;

  font-size: 2.4rem;

  line-height: 1;
}

.brand-title span:last-child {
  margin-left: 6px;
}

.brand-subtitle {
  margin-top: 10px;

  color: rgba(255, 255, 255, 0.7);

  font-size: 15px;
}

/* FOOTER */

.left-footer {
  display: flex;
  align-items: center;

  gap: 9px;

  color: rgba(255, 255, 255, 0.65);

  font-size: 12px;
}

.status-dot {
  width: 7px;
  height: 7px;

  flex-shrink: 0;

  border-radius: 50%;

  background: #00d1b2;

  box-shadow: 0 0 0 4px rgba(0, 209, 178, 0.12);
}

/* =====================================================
   RIGHT
===================================================== */

.right-panel {
  display: flex;

  align-items: center;
  justify-content: center;

  width: 50%;

  min-height: calc(100vh - 48px);

  padding: 40px 60px;

  box-sizing: border-box;

  background: #ffffff;
}

/* =====================================================
   TRANSITION
===================================================== */

.fade-transform-enter-active,
.fade-transform-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-transform-enter-from {
  opacity: 0;

  transform: translateX(-20px);
}

.fade-transform-leave-to {
  opacity: 0;

  transform: translateX(20px);
}

/* =====================================================
   TABLET
===================================================== */

@media screen and (max-width: 1023px) {
  .auth-layout {
    padding: 16px;
  }

  .left-wrapper {
    min-height: calc(100vh - 32px);

    padding-right: 8px;
  }

  .left-panel {
    height: calc(100vh - 32px);

    border-radius: 20px;
  }

  .right-panel {
    min-height: calc(100vh - 32px);

    padding: 30px;
  }

  .left-content {
    padding: 32px;
  }
}

/* =====================================================
   MOBILE
===================================================== */

@media screen and (max-width: 768px) {
  .auth-layout {
    display: block;

    min-height: 100vh;

    padding: 0;
  }

  .right-panel {
    width: 100%;

    min-height: 100vh;

    padding: 30px 24px;
  }
}
</style>
