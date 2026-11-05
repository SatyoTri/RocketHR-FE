<template>
  <div class="forbidden-page">
    <div class="forbidden-content">
      <!-- Pastikan untuk mengganti path src di bawah dengan lokasi file gambar ilustrasi Anda -->
      <img
        src="@/assets/forbidden.svg"
        alt="Access Denied Illustration"
        class="forbidden-image"
      />

      <h1 class="forbidden-title">Access Denied</h1>
      <p class="forbidden-desc">
        You don't have permission to access this page. Please contact<br />
        your administrator if you believe you should have access.
      </p>

      <div class="forbidden-actions">
        <button class="btn-primary" @click="goHome">Back to Home</button>
        <button class="btn-secondary" @click="goBack">Go Back</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goHome = () => router.push('/');
const goBack = () => router.back();
</script>

<style scoped>
.forbidden-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff; /* Background putih bersih menyesuaikan gambar */
  padding: 24px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica,
    Arial, sans-serif;
}

.forbidden-content {
  text-align: center;
  max-width: 500px;
  width: 100%;
}

.forbidden-image {
  width: 100%;
  max-width: 420px;
  height: auto;
  margin-bottom: 24px;
  /* Jika gambar bawaan belum memiliki border-radius untuk background abu-abunya, Anda bisa menambahkannya di sini */
  /* border-radius: 16px; */
}

.forbidden-title {
  font-size: 22px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 12px;
}

.forbidden-desc {
  color: #666666;
  font-size: 14px;
  line-height: 1.6;
  margin: 0 auto 32px;
  max-width: 400px;
}

.forbidden-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

/* Menggunakan tema monokrom menyesuaikan ilustrasi */
.btn-primary {
  background: #1a1a1a;
  color: #ffffff;
}

.btn-primary:hover {
  background: #333333;
}

.btn-secondary {
  background: #f0f0f0;
  color: #1a1a1a;
}

.btn-secondary:hover {
  background: #e4e4e4;
}
</style>
