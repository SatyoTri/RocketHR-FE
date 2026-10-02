<template>
  <div class="login-wrapper p-5">
    <div class="login-content">
      <div class="has-text-centered mb-5">
        <img
          src="../../assets/mtf-logo 1.png"
          alt="Logo"
          class="mb-5"
          style="max-height: 50px"
        />

        <h2 class="title is-4 has-text-weight-bold mb-2">
          Yeay, selamat datang kembali!
        </h2>
        <p class="has-text-grey is-size-6 subtitle-text">
          Semoga lancar ya kerjaannya! Yuk, login dulu pakai<br />
          kredensial yang kamu punya.
        </p>
      </div>

      <SignInForm />
    </div>

    <!-- Copyright Footer -->
    <div class="copyright-text has-text-centered">
      &copy; 2026 Human Capital Information System. All Rights Reserved.
    </div>
  </div>
</template>

<script lang="ts" setup>
import SignInForm from '@/components/authentication/SignInForm.vue';
</script>

<style scoped>
.login-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

.login-content {
  width: 100%;
  max-width: 400px; /* Membatasi lebar agar mirip desain */
}

.subtitle-text {
  line-height: 1.5;
  font-size: 0.9rem;
}

.copyright-text {
  position: absolute;
  bottom: 2rem;
  font-size: 0.7rem;
  color: #a0a0a0;
  width: 100%;
}

@media screen and (max-width: 768px) {
  .login-wrapper {
    min-height: 100vh;
    padding: 24px !important;
    justify-content: center;
  }

  .login-content {
    width: 100%;
    max-width: 400px;
  }

  .subtitle-text {
    font-size: 0.85rem;
    line-height: 1.6;
  }

  .copyright-text {
    position: static;
    margin-top: 32px;
    padding: 0 8px 8px;
    font-size: 0.65rem;
  }
}
</style>
