<template>
  <router-view />

  <Toast></Toast>
  <DialogConfirmation></DialogConfirmation>
</template>

<script setup lang="ts">
import DialogConfirmation from '@/components/~global/DialogConfirmation.vue';
import Toast from './components/~global/Toast.vue';

defineOptions({
  name: 'App',
});
</script>
