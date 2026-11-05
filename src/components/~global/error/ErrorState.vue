<template>
  <div
    class="error-state is-flex is-flex-direction-column is-align-items-center is-justify-content-center py-6"
  >
    <figure class="image mb-4 error-state-img">
      <img :src="imageUrl" alt="Unable to Connect" />
    </figure>
    <p class="is-size-5 has-text-weight-bold has-text-dark mb-2">
      {{ title }}
    </p>
    <p class="is-size-6 has-text-grey has-text-centered error-description">
      {{ description }}
    </p>

    <!-- <slot name="action">
      <button
        v-if="showRetry"
        class="button is-primary is-outlined mt-4"
        @click="$emit('retry')"
      >
        Try Again
      </button>
    </slot> -->
  </div>
</template>

<script setup lang="ts">
import errorImage from '@/assets/errorstate.svg';

defineProps({
  title: {
    type: String,
    default: 'Unable to Connect',
  },
  description: {
    type: String,
    default:
      "We couldn't establish a connection. Please check your internet connection and try again.",
  },
  imageUrl: {
    type: String,
    default: errorImage, // Sesuaikan dengan path project Anda
  },
  showRetry: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['retry']);
</script>

<style scoped>
.error-state {
  width: 100%;
  min-height: 350px;
}

.error-state-img {
  width: 320px; /* Ukuran bisa disesuaikan agar proporsional */
  max-width: 100%;
}

.error-description {
  max-width: 400px; /* Membatasi lebar teks agar rapi seperti di gambar */
  line-height: 1.5;
}
</style>
