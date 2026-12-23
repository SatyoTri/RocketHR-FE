<template>
  <section
    class="flex min-h-screen items-center justify-center bg-canvas px-6 py-12"
  >
    <div
      class="w-full max-w-md rounded-2xl border border-border bg-surface p-10 text-center shadow-card"
    >
      <div
        class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand-action"
      >
        <i class="fas fa-compass text-2xl"></i>
      </div>

      <p class="font-display text-5xl font-extrabold tracking-tight text-brand-primary">
        404
      </p>
      <h1 class="mt-2 font-display text-lg font-bold text-ink-primary">
        Page Not Found
      </h1>
      <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
        Halaman yang Anda cari tidak ditemukan atau telah dipindahkan.
      </p>

      <div class="mt-6 flex items-center justify-center gap-2.5">
        <Button color="primary" @click="goHome">Back to Home</Button>
        <Button color="secondary" @click="goBack">Go Back</Button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';

defineOptions({
  name: 'ErrorNotFound',
});

const router = useRouter();
const goHome = () => router.push('/');
const goBack = () => router.back();
</script>
