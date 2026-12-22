<template>
  <form @submit.prevent="handleSignIn">
    <div class="field mb-4">
      <div class="control">
        <input
          class="input custom-input"
          type="text"
          v-model="username"
          placeholder="Email atau Username"
          required
        />
      </div>
    </div>

    <div class="field mb-1">
      <div class="control has-icons-right">
        <input
          class="input custom-input"
          :type="showPassword ? 'text' : 'password'"
          v-model="password"
          placeholder="Password"
          required
        />
        <span
          class="icon is-right eye-icon"
          @click="showPassword = !showPassword"
        >
          <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
        </span>
      </div>
    </div>

    <div
      class="is-flex is-justify-content-space-between is-align-items-center mb-5"
    >
      <p class="help has-text-grey is-size-7 ml-1 mb-0">
        Perhatikan huruf besar, angka, dan simbolnya ya!
      </p>
      <router-link
        to="/forgot-password"
        class="is-size-7 has-text-info has-text-weight-semibold"
      >
        Lupa Password?
      </router-link>
    </div>

    <div
      v-if="errorMessage"
      class="notification is-danger is-light p-2 mb-4 is-size-7"
    >
      {{ errorMessage }}
    </div>

    <div class="field mt-5">
      <div class="control">
        <button
          class="button is-info is-fullwidth login-btn has-text-weight-bold"
          type="submit"
          :disabled="loading"
        >
          {{ loading ? 'Loading...' : 'Login' }}
        </button>
      </div>
    </div>

    <div class="has-text-centered mt-4">
      <p class="is-size-7 has-text-grey terms-text">
        Dengan melanjutkan, kamu menyetujui
        <a href="#" class="has-text-info has-text-weight-semibold"
          >Ketentuan Penggunaan</a
        >
        dan
        <a href="#" class="has-text-info has-text-weight-semibold"
          >Kebijakan Privasi</a
        >.
      </p>
    </div>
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
.custom-input {
  border-radius: 6px;
  box-shadow: none;
  border-color: #e2e2e2;
  height: 48px;
  font-size: 0.9rem;
}

.custom-input:focus {
  border-color: #0088ff;
  box-shadow: 0 0 0 0.125em rgba(0, 136, 255, 0.25);
}

.eye-icon {
  cursor: pointer;
  pointer-events: all !important;
  height: 48px;
  color: #b5b5b5;
  z-index: 5;
}

.login-btn {
  height: 44px;
  border-radius: 6px;
  background-color: #0088ff;
}

.terms-text {
  line-height: 1.6;
  margin: 0 auto;
  max-width: 100%;
}

@media screen and (max-width: 768px) {
  .terms-text {
    font-size: 0.7rem !important;
    padding: 0 0.5rem;
  }
}
</style>
