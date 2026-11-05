<template>
  <div
    class="empty-state is-flex is-flex-direction-column is-align-items-center is-justify-content-center py-6"
  >
    <figure class="image mb-4 empty-state-img">
      <!-- Sesuaikan path src dengan lokasi aset gambar Anda -->
      <img :src="imageUrl" alt="No Data Available" />
    </figure>
    <p class="is-size-5 has-text-weight-bold has-text-dark mb-2">
      {{ title }}
    </p>
    <p class="is-size-6 has-text-grey">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
import defaultPicture from '@/assets/emptystate.svg';
defineProps({
  title: {
    type: String,
    default: 'No Data Available',
  },
  description: {
    type: String,
    default: 'No data is available to display at the moment.',
  },
  imageUrl: {
    type: String,
    default: defaultPicture, // Ubah sesuai path project Anda
  },
});
</script>

<style scoped>
.empty-state {
  width: 100%;
  min-height: 350px;
}

.empty-state-img {
  width: 280px; /* Sesuaikan ukuran ilustrasi */
  max-width: 100%;
}
</style>
