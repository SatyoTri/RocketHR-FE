<template>
  <div class="forbidden-page">
    <div class="forbidden-card">
      <div class="forbidden-icon">
        <i class="fas fa-ban"></i>
      </div>
      <h1 class="forbidden-code">403</h1>
      <h2 class="forbidden-title">Akses Ditolak</h2>
      <p class="forbidden-desc">
        Anda tidak memiliki izin untuk mengakses halaman ini. Silakan hubungi
        administrator jika Anda merasa ini adalah kesalahan.
      </p>
      <div class="forbidden-actions">
        <button class="btn-home" @click="goHome">
          <i class="fas fa-home"></i>
          Kembali ke Beranda
        </button>
        <button class="btn-back" @click="goBack">
          <i class="fas fa-arrow-left"></i>
          Kembali
        </button>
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
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 24px;
}

.forbidden-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.1);
  padding: 56px 48px;
  text-align: center;
  max-width: 480px;
  width: 100%;
}

.forbidden-icon {
  font-size: 64px;
  color: #e74c3c;
  margin-bottom: 16px;
}

.forbidden-code {
  font-size: 80px;
  font-weight: 800;
  color: #2c3e50;
  line-height: 1;
  margin: 0 0 8px;
}

.forbidden-title {
  font-size: 24px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 12px;
}

.forbidden-desc {
  color: #7f8c8d;
  font-size: 15px;
  line-height: 1.6;
  margin-bottom: 32px;
}

.forbidden-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-home,
.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.btn-home {
  background: #3498db;
  color: #fff;
}

.btn-home:hover {
  background: #2980b9;
  transform: translateY(-1px);
}

.btn-back {
  background: #ecf0f1;
  color: #2c3e50;
}

.btn-back:hover {
  background: #dde1e4;
  transform: translateY(-1px);
}
</style>
