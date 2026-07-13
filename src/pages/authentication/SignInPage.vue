<template>
  <div class="p-5">
    <div class="has-text-centered mb-6">
      <div class="title is-3 has-text-primary">HC Admin System</div>

      <div class="has-text-grey is-size-6">
        Welcome back, please sign in to continue
      </div>
    </div>

    <hr class="mb-6" />

    <SignInForm />
  </div>
</template>

<script lang="ts" setup>
import SignInForm from '@/components/authentication/SignInForm.vue';
</script>
