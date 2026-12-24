<template>
  <section
    class="flex min-h-screen items-center justify-center bg-canvas px-6 py-12"
  >
    <div
      class="w-full max-w-lg rounded-2xl border border-border bg-surface p-10 text-center shadow-card"
    >
      <img
        src="@/assets/forbidden.svg"
        alt="Access Denied Illustration"
        class="mx-auto mb-6 h-auto w-full max-w-[320px]"
      />

      <h1 class="font-display text-2xl font-bold tracking-tight text-brand-primary">
        Access Denied
      </h1>
      <p class="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
        You don't have permission to access this page. Please contact your administrator if you believe you should have access.
      </p>

      <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button color="primary" @click="goHome">Back to Home</Button>
        <Button color="secondary" @click="goBack">Go Back</Button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';

const router = useRouter();

const goHome = () => router.push('/');
const goBack = () => router.back();
</script>
