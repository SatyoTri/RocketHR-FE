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

        <h2 class="title is-4 has-text-weight-bold mb-2">Lupa Password?</h2>
        <p class="has-text-grey is-size-6 subtitle-text">
          Masukkan email atau username akun kamu untuk mendapatkan instruksi
          reset password.
        </p>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="field mb-4">
          <div class="control">
            <input
              v-model="email"
              class="input custom-input"
              type="text"
              placeholder="Email atau Username"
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
            {{ loading ? 'Mengirim...' : 'Kirim Permintaan Reset' }}
          </button>
        </div>

        <div
          class="is-flex is-justify-content-space-between is-align-items-center mt-4 is-size-7"
        >
          <router-link to="/sign-in" class="has-text-grey has-text-weight-medium">
            &larr; Kembali ke Login
          </router-link>
          <router-link
            to="/reset-password"
            class="has-text-info has-text-weight-semibold"
          >
            Sudah punya token?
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
import { useAuthStore } from '@/stores/authentication/auth-store';

const authStore = useAuthStore();

const email = ref('');
const loading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const handleSubmit = async () => {
  loading.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  try {
    const res = await authStore.forgotPassword(email.value.trim());
    successMessage.value =
      res?.message ||
      'Jika akun ditemukan, instruksi reset password telah dikirimkan.';
  } catch (error: any) {
    errorMessage.value =
      error?.message || 'Gagal memproses permintaan reset password.';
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
