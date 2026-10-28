<template>
  <div class="modal" :class="{ 'is-active': isOpen }">
    <div class="modal-background" @click="closeModal"></div>
    <div class="modal-content custom-modal-card">
      <div class="box custom-box">
        <!-- Header -->
        <div class="modal-header">
          <div class="header-text">
            <h3 class="title is-5 mb-1">Add New File</h3>
            <p v-if="step === 'crop'" class="subtitle is-6 has-text-grey">
              Adjust the photo so it fits the profile frame.
            </p>
            <p v-else class="subtitle is-6 has-text-grey">
              Review the photo before applying it.
            </p>
          </div>
          <button class="button is-white close-btn" @click="closeModal">
            <span class="icon">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </span>
          </button>
        </div>

        <hr class="mt-4 mb-4" />

        <!-- BODY 1: Crop Area -->
        <div v-if="step === 'crop'" class="crop-area-wrapper">
          <div
            ref="cropContainerRef"
            class="crop-container"
            @mousedown="startDrag"
            @mousemove="onDrag"
            @mouseup="stopDrag"
            @mouseleave="stopDrag"
            @wheel.prevent="onZoom"
          >
            <!-- Gambar yang bisa digeser dan di-zoom -->
            <img
              ref="imageRef"
              :src="imageUrl"
              class="image-to-crop"
              :style="{
                transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
              }"
              @dragstart.prevent
            />

            <!-- Frame Potongan (Cutout Mask) -->
            <div class="crop-mask"></div>
          </div>
        </div>

        <!-- BODY 2: Preview Area -->
        <div v-else class="preview-area-wrapper">
          <div class="preview-container">
            <img
              :src="imageUrl"
              class="image-preview"
              :style="{
                transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
              }"
            />
          </div>
        </div>

        <!-- Footer -->
        <div class="modal-footer mt-5">
          <!-- Tombol State: Crop -->
          <template v-if="step === 'crop'">
            <button class="button outline-btn" @click="closeModal">
              Cancel
            </button>
            <button class="button dark-btn" @click="goToPreview">
              Preview
            </button>
          </template>

          <!-- Tombol State: Preview -->
          <template v-else>
            <div class="buttons-group">
              <button class="button outline-btn" @click="goBackToCrop">
                Back
              </button>
              <button class="button outline-btn" @click="closeModal">
                Cancel
              </button>
              <button class="button dark-btn" @click="applyPhoto">
                Use This Photo
              </button>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onBeforeUnmount, nextTick } from 'vue';

const props = defineProps<{
  isOpen: boolean;
  imageUrl: string | undefined;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'crop', image: string): void;
}>();

const step = ref<'crop' | 'preview'>('crop');

const imageRef = ref<HTMLImageElement | null>(null);
const cropContainerRef = ref<HTMLDivElement | null>(null);

const scale = ref(1);
const translateX = ref(0);
const translateY = ref(0);

const isDragging = ref(false);
const startX = ref(0);
const startY = ref(0);

const croppedImageUrl = ref<string | null>(null);

const FRAME_WIDTH = 320;
const FRAME_HEIGHT = 420;

const resetCrop = () => {
  step.value = 'crop';
  scale.value = 1;
  translateX.value = 0;
  translateY.value = 0;
  croppedImageUrl.value = null;
};

watch(
  () => [props.isOpen, props.imageUrl] as const,
  async ([isOpen]) => {
    if (isOpen) {
      resetCrop();
      await nextTick();
    }
  }
);

const startDrag = (e: MouseEvent) => {
  if (e.button !== 0) return;

  isDragging.value = true;
  startX.value = e.clientX - translateX.value;
  startY.value = e.clientY - translateY.value;
};

const onDrag = (e: MouseEvent) => {
  if (!isDragging.value) return;

  translateX.value = e.clientX - startX.value;
  translateY.value = e.clientY - startY.value;
};

const stopDrag = () => {
  isDragging.value = false;
};

const onZoom = (e: WheelEvent) => {
  const intensity = 0.05;
  const nextScale = scale.value + (e.deltaY < 0 ? intensity : -intensity);

  scale.value = Math.min(5, Math.max(0.2, nextScale));
};

const createCroppedImage = (): string | null => {
  const image = imageRef.value;
  const container = cropContainerRef.value;

  if (!image || !container || !image.naturalWidth || !image.naturalHeight) {
    return null;
  }

  const containerRect = container.getBoundingClientRect();

  // Ukuran asli gambar sebelum transformasi.
  const baseWidth = image.offsetWidth;
  const baseHeight = image.offsetHeight;

  if (!baseWidth || !baseHeight) return null;

  // Posisi gambar setelah scale dan translate.
  const renderedWidth = baseWidth * scale.value;
  const renderedHeight = baseHeight * scale.value;

  const imageLeft =
    containerRect.width / 2 - renderedWidth / 2 + translateX.value;

  const imageTop =
    containerRect.height / 2 - renderedHeight / 2 + translateY.value;

  // Frame crop harus sama dengan posisi .crop-mask.
  const frameLeft = (containerRect.width - FRAME_WIDTH) / 2;
  const frameTop = (containerRect.height - FRAME_HEIGHT) / 2;

  // Konversi koordinat frame dari tampilan ke gambar asli.
  const sourceScaleX = image.naturalWidth / renderedWidth;
  const sourceScaleY = image.naturalHeight / renderedHeight;

  const sourceX = (frameLeft - imageLeft) * sourceScaleX;
  const sourceY = (frameTop - imageTop) * sourceScaleY;

  const sourceWidth = FRAME_WIDTH * sourceScaleX;
  const sourceHeight = FRAME_HEIGHT * sourceScaleY;

  // Tolak crop jika sebagian frame berada di luar gambar.
  if (
    sourceX < 0 ||
    sourceY < 0 ||
    sourceX + sourceWidth > image.naturalWidth ||
    sourceY + sourceHeight > image.naturalHeight
  ) {
    return null;
  }

  const canvas = document.createElement('canvas');
  canvas.width = FRAME_WIDTH;
  canvas.height = FRAME_HEIGHT;

  const context = canvas.getContext('2d');
  if (!context) return null;

  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    0,
    0,
    FRAME_WIDTH,
    FRAME_HEIGHT
  );

  return canvas.toDataURL('image/png');
};

const goToPreview = () => {
  const result = createCroppedImage();

  if (!result) {
    alert('Crop gagal. Pastikan seluruh area frame berada di dalam gambar.');
    return;
  }

  croppedImageUrl.value = result;
  step.value = 'preview';
};

const goBackToCrop = () => {
  step.value = 'crop';
};

const closeModal = () => {
  isDragging.value = false;
  step.value = 'crop';
  emit('close');
};

const applyPhoto = () => {
  if (!croppedImageUrl.value) return;

  // Kirim gambar yang benar-benar sudah dipotong ke parent.
  emit('crop', croppedImageUrl.value);
  closeModal();
};

onBeforeUnmount(() => {
  croppedImageUrl.value = null;
});
</script>

<style scoped>
.custom-modal-card {
  width: 100%;
  max-width: 500px;
  border-radius: var(--radius-large);
}

.custom-box {
  border-radius: var(--radius-large);
  padding: 1.5rem;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.close-btn {
  border: 1px solid var(--color-grey-200);
  border-radius: var(--radius-container);
  width: 36px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* ============================
   STATE 1: CROP AREA 
   ============================ */
.crop-area-wrapper {
  width: 100%;
  height: 480px;
  background-color: var(--color-grey-300);
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  border-radius: var(--radius-control);
}

.crop-container {
  width: 100%;
  height: 100%;
  position: relative;
  cursor: grab;
  display: flex;
  justify-content: center;
  align-items: center;
}

.crop-container:active {
  cursor: grabbing;
}

.image-to-crop {
  max-width: none;
  height: 100%;
  transform-origin: center center;
  pointer-events: none;
}

.crop-mask {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 320px;
  height: 420px;
  border-radius: var(--radius-large);
  box-shadow: 0 0 0 9999px rgba(209, 213, 219, 0.85);
  pointer-events: none;
  border: 2px solid transparent;
}

/* ============================
   STATE 2: PREVIEW AREA 
   ============================ */
.preview-area-wrapper {
  width: 100%;
  height: 480px; /* Samakan tinggi dengan area crop */
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--color-white-100); /* Background putih bersih */
}

.preview-container {
  width: 320px; /* Ukuran persis seperti crop mask */
  height: 420px;
  border-radius: var(--radius-large);
  overflow: hidden; /* Potong gambar yang keluar dari frame */
  display: flex;
  justify-content: center;
  align-items: center;
}

.image-preview {
  max-width: none;
  height: 100%;
  transform-origin: center center;
}

/* ============================
   FOOTER BUTTONS 
   ============================ */
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}

.buttons-group {
  display: flex;
  gap: 0.75rem;
}

.outline-btn {
  border-radius: var(--radius-container);
  border: 1px solid var(--color-grey-600);
  color: var(--color-grey-700);
  font-weight: var(--font-weight-medium);
  background-color: transparent;
}

.outline-btn:hover {
  background-color: var(--color-grey-50);
}

.dark-btn {
  border-radius: var(--radius-container);
  background-color: var(--color-primary-500);
  color: white;
  border: none;
  font-weight: var(--font-weight-medium);
}

.dark-btn:hover {
  background-color: var(--color-grey-700);
  color: white;
}
</style>
