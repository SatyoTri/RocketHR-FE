<template>
  <form @submit.prevent="handleSignIn">
    <div class="field">
      <label class="label">Username</label>
      <input class="input" type="text" v-model="username" required />
    </div>

    <div class="field">
      <label class="label">Password</label>

      <div class="control has-icons-right">
        <input
          class="input"
          :type="showPassword ? 'text' : 'password'"
          v-model="password"
          required
        />

        <span
          class="icon is-small is-right"
          style="cursor: pointer; pointer-events: auto"
          @click="showPassword = !showPassword"
        >
          <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
        </span>
      </div>
    </div>

    <div v-if="errorMessage" class="notification is-danger">
      {{ errorMessage }}
    </div>

    <div class="field mt-5">
      <div class="control">
        <button
          class="button is-primary is-fullwidth"
          type="submit"
          :disabled="loading"
        >
          {{ loading ? 'Loading...' : 'Sign In' }}
        </button>
      </div>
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

    router.push('/');
  } catch (error: any) {
    errorMessage.value =
      error?.error_description ?? 'Invalid username or password';
  } finally {
    loading.value = false;
  }
};
</script>
