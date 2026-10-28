<template>
  <Transition name="fade">
    <div v-if="state.isOpen" class="modal-overlay" @click.self="cancel">
      <div class="modal-card">
        <!-- Header / Text Info -->
        <div class="modal-header">
          <h3 v-if="state.title" class="modal-title">{{ state.title }}</h3>
          <p v-if="state.message" class="modal-message">{{ state.message }}</p>
        </div>

        <!-- Dynamic Input (Opsional jika kedepannya butuh) -->
        <div v-if="state.showInput" class="modal-body">
          <input
            v-model="state.inputValue"
            type="text"
            class="modal-input"
            :placeholder="state.inputPlaceholder || 'Tulis disini...'"
          />
          <p v-if="state.inputHint" class="modal-hint">{{ state.inputHint }}</p>
        </div>

        <!-- Footer / Action Buttons -->
        <div
          class="modal-actions"
          :class="{ 'is-vertical': state.verticalButtons }"
        >
          <!-- Cancel Button (Di sebelah kiri untuk layout horizontal) -->
          <button
            v-if="state.cancelText"
            class="btn btn-secondary"
            @click="cancel"
          >
            {{ state.cancelText }}
          </button>

          <!-- Confirm Button (Menggunakan type jika ada, atau default ke primary) -->
          <button
            v-if="state.confirmText"
            class="btn btn-primary"
            :class="getConfirmButtonClass(state.type)"
            @click="accept"
          >
            {{ state.confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

const { state, accept, cancel } = useConfirmDialog();

// Mapping Bulma class (is-danger, is-warning, dll) atau custom class jika ada
const getConfirmButtonClass = (type?: string) => {
  if (!type) return '';
  if (type.includes('danger')) return 'is-danger';
  if (type.includes('warning')) return 'is-warning';
  if (type.includes('success')) return 'is-success';
  return '';
};
</script>

<style scoped>
/* Modal Backdrop Overlay */
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 16px;
}

/* Transisi Fade */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Modal Card Box sesuai Desain */
.modal-card {
  background: var(--color-white-100);
  border: 1px solid var(--color-grey-200);
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  max-width: 360px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Typography Title & Message */
.modal-title {
  font-size: var(--font-size-h5);
  font-weight: var(--font-weight-bold);
  color: var(--color-grey-800);
  margin: 0 0 6px 0;
}

.modal-message {
  font-size: var(--font-size-b2);
  color: var(--color-grey-500);
  margin: 0;
  line-height: 1.4;
}

/* Input Fields (jika dipanggil dengan showInput) */
.modal-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
}

.modal-input {
  width: 100%;
  padding: 10px 14px;
  border-radius: var(--radius-container);
  border: 1px solid var(--color-grey-200);
  background-color: var(--color-grey-50);
  font-size: var(--font-size-b2);
  color: var(--color-grey-800);
  outline: none;
  box-sizing: border-box;
}

.modal-hint {
  font-size: var(--font-size-c1);
  color: var(--color-grey-400);
  margin: 0;
}

/* Button Layouts */
.modal-actions {
  display: flex;
  gap: 10px;
  width: 100%;
}

.modal-actions.is-vertical {
  flex-direction: column;
}

/* Di susunan vertikal, tombol utama di atas & cancel di bawah */
.modal-actions.is-vertical .btn-primary {
  order: 1;
}
.modal-actions.is-vertical .btn-secondary {
  order: 2;
}

/* Styles Button sesuai desain */
.btn {
  flex: 1;
  padding: 10px 16px;
  border-radius: var(--radius-container);
  font-size: var(--font-size-b2);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid transparent;
}

/* Default Dark/Gray Button (seperti gambar) */
.btn-primary {
  background-color: var(--color-primary-500);
  color: var(--color-white-100);
  border-color: var(--color-primary-500);
}

.btn-primary:hover {
  background-color: var(--color-grey-700);
  border-color: var(--color-grey-700);
}

/* Style saat type dikirim sebagai 'is-danger' */
.btn-primary.is-danger {
  background-color: var(--color-interactive-danger);
  border-color: var(--color-interactive-danger);
  color: var(--color-white-100);
}

.btn-primary.is-danger:hover {
  background-color: var(--color-interactive-danger-hover);
  border-color: var(--color-interactive-danger-hover);
}

/* Outline Secondary Button */
.btn-secondary {
  background-color: var(--color-white-100);
  color: var(--color-grey-600);
  border-color: var(--color-grey-300);
}

.btn-secondary:hover {
  background-color: var(--color-grey-100);
}
</style>
