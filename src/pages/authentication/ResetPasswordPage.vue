<template>
  <div class="auth-wrapper">
    <div class="auth-card">
      <div class="mb-6">
        <div class="mb-4 inline-flex items-center gap-2.5 lg:hidden">
          <div class="mobile-brand-mark flex items-center justify-center">
            <i class="fas fa-rocket text-sm text-white"></i>
          </div>
          <span class="font-display text-lg font-extrabold text-brand-primary">
            Rocket<span class="text-brand-action">HR</span>
          </span>
        </div>

        <h2 class="font-display text-2xl font-bold tracking-tight text-brand-primary">
          Reset Password
        </h2>
        <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
          Masukkan token reset dan password baru minimal 8 karakter.
        </p>
      </div>

      <form @submit.prevent="handleReset" class="space-y-4">
        <div>
          <label class="mb-1.5 block text-xs font-semibold text-ink-secondary">
            Token Reset Password
          </label>
          <input
            v-model="token"
            class="h-11 w-full rounded-xl border border-border-strong bg-canvas px-3.5 text-sm text-ink-primary placeholder:text-ink-subtle transition-all focus:border-brand-action focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
            type="text"
            placeholder="Masukkan token reset"
            required
          />
        </div>

        <div>
          <label class="mb-1.5 block text-xs font-semibold text-ink-secondary">
            Password Baru
          </label>
          <input
            v-model="newPassword"
            class="h-11 w-full rounded-xl border border-border-strong bg-canvas px-3.5 text-sm text-ink-primary placeholder:text-ink-subtle transition-all focus:border-brand-action focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
            type="password"
            placeholder="Minimal 8 karakter"
            minlength="8"
            required
          />
        </div>

        <div>
          <label class="mb-1.5 block text-xs font-semibold text-ink-secondary">
            Konfirmasi Password Baru
          </label>
          <input
            v-model="confirmPassword"
            class="h-11 w-full rounded-xl border border-border-strong bg-canvas px-3.5 text-sm text-ink-primary placeholder:text-ink-subtle transition-all focus:border-brand-action focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
            type="password"
            placeholder="Ulangi password baru"
            minlength="8"
            required
          />
        </div>

        <div
          v-if="successMessage"
          class="flex items-start gap-2.5 rounded-xl border border-semantic-success-border bg-semantic-success-soft px-3.5 py-2.5 text-xs font-medium text-semantic-success-ink"
        >
          <i class="fas fa-check-circle mt-0.5 shrink-0"></i>
          <span>{{ successMessage }}</span>
        </div>

        <div
          v-if="errorMessage"
          class="flex items-start gap-2.5 rounded-xl border border-semantic-danger-border bg-semantic-danger-soft px-3.5 py-2.5 text-xs font-medium text-semantic-danger-ink"
        >
          <i class="fas fa-exclamation-circle mt-0.5 shrink-0"></i>
          <span>{{ errorMessage }}</span>
        </div>

        <Button
          type="submit"
          color="primary"
          size="large"
          fullwidth
          :loading="loading"
        >
          {{ loading ? 'Menyimpan...' : 'Simpan Password Baru' }}
        </Button>

        <div class="pt-2 text-center text-xs">
          <router-link
            to="/sign-in"
            class="font-semibold text-brand-action transition-colors hover:underline"
          >
            &larr; Kembali ke Halaman Login
          </router-link>
        </div>
      </form>
    </div>

    <p class="mt-8 text-center text-xs text-ink-subtle">
      &copy; 2026 RocketHR · Human Capital Information System. All Rights Reserved.
    </p>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authentication/auth-store';
import Button from '@/components/~global/Button.vue';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const token = ref((route.query.token as string) || '');
const newPassword = ref('');
const confirmPassword = ref('');
const loading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const handleReset = async () => {
  errorMessage.value = '';
  successMessage.value = '';

  if (newPassword.value !== confirmPassword.value) {
    errorMessage.value = 'Konfirmasi password tidak cocok.';
    return;
  }

  loading.value = true;
  try {
    const res = await authStore.resetPassword(
      token.value.trim(),
      newPassword.value
    );
    successMessage.value =
      res?.message || 'Password berhasil diubah. Mengarahkan ke login...';
    setTimeout(() => {
      router.push({ name: 'sign-in' });
    }, 1500);
  } catch (error: any) {
    errorMessage.value =
      error?.message || 'Token tidak valid atau sudah kedaluwarsa.';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.auth-wrapper {
  width: 100%;
  max-width: 430px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.auth-card {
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
  background: linear-gradient(145deg, #002b5b 0%, #0056b3 100%);
}
</style>
