<template>
  <div class="profile-photo-container" :class="wrapperClass">
    <!-- Wrapper khusus untuk gambar -->
    <div class="image-wrapper">
      <img
        :src="currentSrc"
        :alt="alt"
        class="profile-photo"
        :class="imgClass"
        @error="handleError"
      />
    </div>

    <!-- Tombol edit hanya muncul jika sedang dalam mode edit -->
    <div v-if="isEditMode" class="action-wrapper">
      <button
        type="button"
        class="button is-small is-outlined is-link"
        @click="$emit('edit-click')"
      >
        <span>Edit Image</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import defaultAvatar from '@/assets/default-profpic.png';

const props = withDefaults(
  defineProps<{
    src?: string | null;
    alt?: string;
    isEditMode?: boolean; // Prop baru untuk mode edit
    wrapperClass?: string;
    imgClass?: string;
  }>(),
  {
    src: null,
    alt: 'Profile Photo',
    isEditMode: false,
    wrapperClass: '',
    imgClass: '',
  }
);

// Daftarkan event yang akan dikirim ke parent
defineEmits(['edit-click']);

const currentSrc = ref(props.src || defaultAvatar);

watch(
  () => props.src,
  (newSrc) => {
    currentSrc.value = newSrc || defaultAvatar;
  }
);

const handleError = () => {
  if (currentSrc.value !== defaultAvatar) {
    currentSrc.value = defaultAvatar;
  }
};
</script>

<style scoped>
.profile-photo-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column; /* Susun atas-bawah */
  justify-content: flex-end;
  align-items: center;
  gap: 1rem; /* Memberikan jarak antara foto dan tombol */
  padding-bottom: 1.5rem; /* Memberikan jarak ekstra agar foto terangkat sedikit ke atas dari dasar */
}

.image-wrapper {
  width: 100%;
  flex-grow: 1; /* Mengisi sisa ruang di atas tombol */
  display: flex;
  justify-content: center;
  align-items: flex-end; /* Memastikan foto tetap memijak garis imajiner di dalam wrappernya */
  overflow: hidden;
  border-radius: 8px;
}

.profile-photo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: bottom center;
}

.action-wrapper {
  display: flex;
  justify-content: center;
  width: 100%;
}
</style>
