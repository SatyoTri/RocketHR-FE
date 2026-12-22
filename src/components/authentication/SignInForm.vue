<template>
  <form @submit.prevent="handleSignIn" class="space-y-4">
    <div>
      <label class="mb-1.5 block text-xs font-semibold text-ink-secondary">
        Email atau Username
      </label>
      <div class="relative">
        <span class="input-prefix-icon">
          <i class="far fa-user text-xs"></i>
        </span>
        <input
          class="modern-input pl-10"
          type="text"
          v-model="username"
          placeholder="nama@perusahaan.com atau username"
          autocomplete="username"
          required
        />
      </div>
    </div>

    <div>
      <div class="mb-1.5 flex items-center justify-between">
        <label class="block text-xs font-semibold text-ink-secondary">
          Password
        </label>
        <router-link
          to="/forgot-password"
          class="text-xs font-semibold text-brand-primary transition-colors hover:text-brand-hover"
        >
          Lupa Password?
        </router-link>
      </div>
      <div class="relative">
        <span class="input-prefix-icon">
          <i class="fas fa-lock text-xs"></i>
        </span>
        <input
          class="modern-input pl-10 pr-10"
          :type="showPassword ? 'text' : 'password'"
          v-model="password"
          placeholder="Masukkan password Anda"
          autocomplete="current-password"
          required
        />
        <button
          type="button"
          class="eye-toggle"
          @click="showPassword = !showPassword"
          :aria-label="showPassword ? 'Hide password' : 'Show password'"
        >
          <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
        </button>
      </div>
      <p class="mt-1.5 text-[11px] text-ink-muted">
        Perhatikan huruf besar, angka, dan simbol pada password Anda.
      </p>
    </div>

    <div
      v-if="errorMessage"
      class="flex items-start gap-2.5 rounded-xl border border-semantic-danger-border bg-semantic-danger-soft px-3.5 py-2.5 text-xs font-medium text-semantic-danger-ink"
    >
      <i class="fas fa-exclamation-circle mt-0.5 shrink-0"></i>
      <span>{{ errorMessage }}</span>
    </div>

    <button
      class="login-btn mt-2 flex w-full items-center justify-center gap-2"
      type="submit"
      :disabled="loading"
    >
      <i v-if="loading" class="fas fa-circle-notch fa-spin text-sm"></i>
      <span>{{ loading ? 'Signing in...' : 'Sign In ke RocketHR' }}</span>
      <i v-if="!loading" class="fas fa-arrow-right text-xs"></i>
    </button>

    <p class="pt-2 text-center text-[11px] leading-relaxed text-ink-muted">
      Dengan melanjutkan, Anda menyetujui
      <a href="#" class="font-semibold text-brand-primary hover:underline">
        Ketentuan Penggunaan
      </a>
      dan
      <a href="#" class="font-semibold text-brand-primary hover:underline">
        Kebijakan Privasi
      </a>
      .
    </p>
  </form>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authentication/auth-store';

const router = useRouter();
const authStore = useAuthStore();

const username = ref('');
const password = ref('');
const showPassword = ref(false);
const loading = ref(false);
const errorMessage = ref('');

const handleSignIn = async () => {
  loading.value = true;
  errorMessage.value = '';

  try {
    await authStore.signIn({
      username: username.value,
      password: password.value,
    });
    if (authStore.isSuperAdmin) {
      router.push('/superadmin/companies');
    } else {
      router.push('/');
    }
  } catch (error: any) {
    errorMessage.value =
      error?.message ||
      error?.error_description ||
      'Invalid username or password';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.modern-input {
  width: 100%;
  height: 44px;
  border-radius: 10px;
  border: 1px solid var(--color-border-strong);
  background: var(--color-canvas);
  color: var(--color-ink-primary);
  font-size: 0.875rem;
  padding-right: 14px;
  transition: all 0.15s ease;
}

.modern-input::placeholder {
  color: var(--color-ink-subtle);
}

.modern-input:focus {
  outline: none;
  background: var(--color-surface);
  border-color: var(--color-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-brand-ring) 18%, transparent);
}

.input-prefix-icon {
  position: absolute;
  left: 13px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-ink-subtle);
  pointer-events: none;
}

.eye-toggle {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: var(--color-ink-muted);
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 6px;
  transition: color 0.15s ease;
}

.eye-toggle:hover {
  color: var(--color-ink-primary);
}

.login-btn {
  height: 44px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 8px 18px -6px rgba(79, 70, 229, 0.55);
  transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease;
}

.login-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 12px 22px -6px rgba(79, 70, 229, 0.65);
  filter: brightness(1.04);
}

.login-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
