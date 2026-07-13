<template>
  <section class="hero is-fullheight is-primary">
    <div class="hero-body has-text-centered">
      <div class="container">
        <p class="title is-1">404</p>
        <p class="subtitle">Oops. Nothing here...</p>
        <router-link class="button is-light" to="/">Go Home</router-link>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineOptions({
  name: 'ErrorNotFound'
});
</script>
