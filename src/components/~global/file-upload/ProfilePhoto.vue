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

      <!-- Tombol Edit Image melayang di pojok kiri bawah -->
      <button type="button" class="edit-image-btn" @click="$emit('edit-click')">
        <!-- Icon Image / Picture -->
        <svg
          class="btn-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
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
    wrapperClass?: string;
    imgClass?: string;
  }>(),
  {
    src: null,
    alt: 'Profile Photo',
    wrapperClass: '',
    imgClass: '',
  }
);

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
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.image-wrapper {
  position: relative; /* Penting agar tombol melayang relatif terhadap area gambar */
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  overflow: hidden;
  border-radius: var(--radius-container);
}

.profile-photo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: bottom center;
}

/* Styling Tombol Edit Image */
.edit-image-btn {
  position: absolute;
  bottom: 12px;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background-color: rgba(
    60,
    60,
    60,
    0.65
  ); /* Transparan gelap seperti di gambar */
  backdrop-filter: blur(4px); /* Efek blur halus di belakang tombol */
  color: var(--color-white-100);
  border: none;
  border-radius: var(--radius-control);
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.1s ease;
  z-index: 10;
}

.edit-image-btn:hover {
  background-color: rgba(40, 40, 40, 0.85);
}

.edit-image-btn:active {
  transform: scale(0.97);
}

.btn-icon {
  width: 14px;
  height: 14px;
  stroke: var(--color-white-100);
}
</style>
