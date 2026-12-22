<template>
  <div class="auth-wrapper p-5">
    <div class="auth-content">
      <div class="has-text-centered mb-5">
        <img
          src="../../assets/mtf-logo 1.png"
          alt="Logo"
          class="mb-5"
          style="max-height: 50px"
        />

        <h2 class="title is-4 has-text-weight-bold mb-2">Reset Password</h2>
        <p class="has-text-grey is-size-6 subtitle-text">
          Masukkan token reset dan password baru minimal 8 karakter.
        </p>
      </div>

      <form @submit.prevent="handleReset">
        <div class="field mb-3">
          <div class="control">
            <input
              v-model="token"
              class="input custom-input"
              type="text"
              placeholder="Token Reset Password"
              required
            />
          </div>
        </div>

        <div class="field mb-3">
          <div class="control">
            <input
              v-model="newPassword"
              class="input custom-input"
              type="password"
              placeholder="Password Baru (min. 8 karakter)"
              minlength="8"
              required
            />
          </div>
        </div>

        <div class="field mb-4">
          <div class="control">
            <input
              v-model="confirmPassword"
              class="input custom-input"
              type="password"
              placeholder="Konfirmasi Password Baru"
              minlength="8"
              required
            />
          </div>
        </div>

        <div
          v-if="successMessage"
          class="notification is-success is-light p-3 mb-4 is-size-7"
        >
          {{ successMessage }}
        </div>

        <div
          v-if="errorMessage"
          class="notification is-danger is-light p-3 mb-4 is-size-7"
        >
          {{ errorMessage }}
        </div>

        <div class="field mt-4">
          <button
            class="button is-info is-fullwidth submit-btn has-text-weight-bold"
            type="submit"
            :disabled="loading"
          >
            {{ loading ? 'Menyimpan...' : 'Simpan Password Baru' }}
          </button>
        </div>

        <div class="has-text-centered mt-4 is-size-7">
          <router-link to="/sign-in" class="has-text-info has-text-weight-semibold">
            &larr; Kembali ke Halaman Login
          </router-link>
        </div>
      </form>
    </div>

    <div class="copyright-text has-text-centered">
      &copy; 2026 Human Capital Information System. All Rights Reserved.
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authentication/auth-store';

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
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.auth-content {
  width: 100%;
  max-width: 400px;
}

.subtitle-text {
  line-height: 1.5;
  font-size: 0.9rem;
}

.custom-input {
  border-radius: 6px;
  box-shadow: none;
  border-color: #e2e2e2;
  height: 48px;
  font-size: 0.9rem;
}

.submit-btn {
  height: 44px;
  border-radius: 6px;
  background-color: #0088ff;
}

.copyright-text {
  position: absolute;
  bottom: 2rem;
  font-size: 0.7rem;
  color: #a0a0a0;
  width: 100%;
}
</style>
