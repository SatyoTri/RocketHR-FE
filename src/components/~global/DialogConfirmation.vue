<template>
  <div class="modal" :class="{ 'is-active': state.isOpen }">
    <div class="modal-background" @click="cancel"></div>

    <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title">{{ state.title }}</p>
        <button class="delete" aria-label="close" @click="cancel"></button>
      </header>

      <section class="modal-card-body">
        <p>{{ state.message }}</p>
      </section>

      <footer class="modal-card-foot">
        <button class="button" :class="state.type" @click="accept">
          {{ state.confirmText }}
        </button>
        <button class="button" @click="cancel">
          {{ state.cancelText }}
        </button>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

const { state, accept, cancel } = useConfirmDialog();
</script>
