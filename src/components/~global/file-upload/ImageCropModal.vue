<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/40 p-4 backdrop-blur-xs"
      @click.self="closeModal"
    >
      <div
        class="w-full max-w-[500px] rounded-xl border border-border bg-surface p-6 shadow-modal"
      >
        <!-- Header -->
        <div class="flex items-start justify-between gap-4">
          <div>
            <h3 class="text-base font-semibold text-ink-primary">Add New File</h3>
            <p v-if="step === 'crop'" class="mt-0.5 text-xs text-ink-muted">
              Adjust the photo so it fits the profile frame.
            </p>
            <p v-else class="mt-0.5 text-xs text-ink-muted">
              Review the photo before applying it.
            </p>
          </div>
          <button
            type="button"
            class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
            aria-label="Close modal"
            @click="closeModal"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <hr class="my-4 border-border" />

        <!-- BODY 1: Crop Area -->
        <div
          v-if="step === 'crop'"
          class="relative flex h-[480px] w-full items-center justify-center overflow-hidden rounded-lg bg-border-strong"
        >
          <div
            ref="cropContainerRef"
            class="relative flex h-full w-full cursor-grab items-center justify-center active:cursor-grabbing"
            @mousedown="startDrag"
            @mousemove="onDrag"
            @mouseup="stopDrag"
            @mouseleave="stopDrag"
            @wheel.prevent="onZoom"
          >
            <img
              ref="imageRef"
              :src="imageUrl"
              class="pointer-events-none h-full max-w-none origin-center"
              :style="{
                transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
              }"
              @dragstart.prevent
            />

            <div class="crop-mask"></div>
          </div>
        </div>

        <!-- BODY 2: Preview Area -->
        <div
          v-else
          class="flex h-[480px] w-full items-center justify-center bg-surface"
        >
          <div
            class="flex h-[420px] w-[320px] items-center justify-center overflow-hidden rounded-xl border border-border"
          >
            <img
              :src="imageUrl"
              class="h-full max-w-none origin-center"
              :style="{
                transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
              }"
            />
          </div>
        </div>

        <!-- Footer -->
        <div class="mt-5 flex justify-end gap-2.5">
          <template v-if="step === 'crop'">
            <button
              type="button"
              class="h-9 cursor-pointer rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-subtle"
              @click="closeModal"
            >
              Cancel
            </button>
            <button
              type="button"
              class="h-9 cursor-pointer rounded-md bg-brand-primary px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
              @click="goToPreview"
            >
              Preview
            </button>
          </template>

          <template v-else>
            <button
              type="button"
              class="h-9 cursor-pointer rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-subtle"
              @click="goBackToCrop"
            >
              Back
            </button>
            <button
              type="button"
              class="h-9 cursor-pointer rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-subtle"
              @click="closeModal"
            >
              Cancel
            </button>
            <button
              type="button"
              class="h-9 cursor-pointer rounded-md bg-brand-primary px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
              @click="applyPhoto"
            >
              Use This Photo
            </button>
          </template>
        </div>
      </div>
    </div>
  </Teleport>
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
.crop-mask {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 320px;
  height: 420px;
  border-radius: var(--radius-card);
  box-shadow: 0 0 0 9999px rgb(15 23 42 / 0.55);
  pointer-events: none;
  border: 2px solid rgb(255 255 255 / 0.85);
}
</style>
