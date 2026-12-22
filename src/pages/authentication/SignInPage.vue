<template>
  <div class="login-wrapper">
    <div class="login-card">
      <div class="mb-7">
        <div class="mb-4 inline-flex items-center gap-2.5 lg:hidden">
          <div class="mobile-brand-mark flex items-center justify-center">
            <i class="fas fa-rocket text-sm text-white"></i>
          </div>
          <span class="font-display text-lg font-extrabold text-ink-primary">
            Rocket<span class="text-brand-primary">HR</span>
          </span>
        </div>

        <h2 class="font-display text-2xl font-bold tracking-tight text-ink-primary">
          Selamat datang kembali
        </h2>
        <p class="mt-1.5 text-sm text-ink-muted">
          Masuk menggunakan akun RocketHR Anda untuk melanjutkan.
        </p>
      </div>

      <SignInForm />
    </div>

    <p class="mt-8 text-center text-xs text-ink-subtle">
      &copy; 2026 RocketHR · Human Capital Information System. All Rights Reserved.
    </p>
  </div>
</template>

<script lang="ts" setup>
import SignInForm from '@/components/authentication/SignInForm.vue';
</script>

<style scoped>
.login-wrapper {
  width: 100%;
  max-width: 430px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.login-card {
  width: 100%;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  padding: 36px 32px;
  box-shadow: var(--shadow-card);
}

.mobile-brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
}
</style>
