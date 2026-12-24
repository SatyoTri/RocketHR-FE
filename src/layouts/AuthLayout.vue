<template>
  <section class="auth-layout">
    <!-- LEFT HERO PANEL -->
    <div class="left-wrapper hidden lg:block">
      <div class="left-panel">
        <div class="mesh-glow glow-1"></div>
        <div class="mesh-glow glow-2"></div>
        <div class="grid-pattern"></div>

        <div class="left-content">
          <!-- Top Brand Badge -->
          <div class="flex items-center gap-3">
            <div class="hero-brand-mark flex items-center justify-center">
              <i class="fas fa-rocket text-lg text-white"></i>
            </div>
            <div>
              <span class="hero-brand-name">RocketHR</span>
              <span class="hero-badge ml-2">Enterprise SaaS</span>
            </div>
          </div>

          <!-- Center Editorial Value Proposition -->
          <div class="my-auto max-w-md py-8">
            <p class="hero-eyebrow mb-3">Human Capital Operating System</p>
            <h1 class="hero-headline mb-4">
              Kelola SDM, Payroll, &amp; Organisasi dalam satu platform modern.
            </h1>
            <p class="hero-desc mb-8">
              Dirancang untuk kecepatan, akurasi data karyawan, dan keamanan
              multi-tenant 4 lapis tingkat enterprise.
            </p>

            <div class="grid grid-cols-2 gap-3">
              <div class="feature-pill">
                <i class="fas fa-shield-alt text-amber-300"></i>
                <span>4-Layer Security</span>
              </div>
              <div class="feature-pill">
                <i class="fas fa-building text-sky-300"></i>
                <span>Multi-Tenant SaaS</span>
              </div>
              <div class="feature-pill">
                <i class="fas fa-calculator text-emerald-300"></i>
                <span>Payroll &amp; Tax Engine</span>
              </div>
              <div class="feature-pill">
                <i class="fas fa-sitemap text-blue-300"></i>
                <span>Org &amp; MPP Control</span>
              </div>
            </div>
          </div>

          <!-- Bottom Status Footer -->
          <div class="left-footer">
            <span class="status-dot"></span>
            <span>All HRIS services operational · Corporate Edition</span>
          </div>
        </div>
      </div>
    </div>

    <!-- RIGHT FORM PANEL -->
    <div class="right-panel">
      <router-view v-slot="{ Component }">
        <transition name="fade-transform" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
.auth-layout {
  display: flex;
  width: 100%;
  min-height: 100vh;
  padding: 18px;
  background: var(--color-canvas);
  overflow: hidden;
}

.left-wrapper {
  width: 50%;
  min-height: calc(100vh - 36px);
}

.left-panel {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: calc(100vh - 36px);
  overflow: hidden;
  border-radius: 24px;
  background: linear-gradient(145deg, #001936 0%, #002b5b 55%, #004080 100%);
  box-shadow: var(--shadow-modal);
}

.mesh-glow {
  position: absolute;
  border-radius: 9999px;
  filter: blur(80px);
  pointer-events: none;
}

.glow-1 {
  width: 420px;
  height: 420px;
  top: -110px;
  right: -80px;
  background: rgba(0, 119, 204, 0.38);
}

.glow-2 {
  width: 340px;
  height: 340px;
  bottom: -120px;
  left: -80px;
  background: rgba(245, 166, 35, 0.24);
}

.grid-pattern {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(148, 163, 184, 0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.07) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(circle at center, black 35%, transparent 85%);
}

.left-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  padding: 44px;
}

.hero-brand-mark {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(135deg, #003b7a 0%, #0056b3 100%);
  border: 1px solid rgba(245, 166, 35, 0.45);
  box-shadow: 0 10px 25px -6px rgba(0, 43, 91, 0.65);
}

.hero-brand-name {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.02em;
}

.hero-badge {
  font-size: 0.68rem;
  font-weight: 600;
  color: #fde68a;
  background: rgba(245, 166, 35, 0.16);
  border: 1px solid rgba(245, 166, 35, 0.35);
  padding: 3px 9px;
  border-radius: 9999px;
}

.hero-eyebrow {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #fbbf24;
}

.hero-headline {
  font-family: var(--font-display);
  font-size: 2.15rem;
  font-weight: 800;
  line-height: 1.18;
  color: #ffffff;
  letter-spacing: -0.03em;
}

.hero-desc {
  font-size: 0.94rem;
  line-height: 1.65;
  color: #cbd5e1;
}

.feature-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(8px);
  color: #f1f5f9;
  font-size: 0.8rem;
  font-weight: 500;
}

.left-footer {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #94a3b8;
  font-size: 0.75rem;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background: #10b981;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.18);
}

.right-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  min-height: calc(100vh - 36px);
  padding: 32px;
}

.fade-transform-enter-active,
.fade-transform-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media screen and (max-width: 1023px) {
  .auth-layout {
    padding: 16px;
  }
  .right-panel {
    width: 100%;
    padding: 24px 16px;
  }
}
</style>
