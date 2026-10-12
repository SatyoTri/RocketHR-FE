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
  background: #ffffff;
  border: 1px solid #e5e7eb;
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
  font-size: 1.125rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 6px 0;
}

.modal-message {
  font-size: 0.875rem;
  color: #6b7280;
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
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background-color: #f9fafb;
  font-size: 0.875rem;
  color: #1f2937;
  outline: none;
  box-sizing: border-box;
}

.modal-hint {
  font-size: 0.75rem;
  color: #9ca3af;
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
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid transparent;
}

/* Default Dark/Gray Button (seperti gambar) */
.btn-primary {
  background-color: #555555;
  color: #ffffff;
  border-color: #555555;
}

.btn-primary:hover {
  background-color: #333333;
  border-color: #333333;
}

/* Style saat type dikirim sebagai 'is-danger' */
.btn-primary.is-danger {
  background-color: #dc2626;
  border-color: #dc2626;
  color: #ffffff;
}

.btn-primary.is-danger:hover {
  background-color: #b91c1c;
  border-color: #b91c1c;
}

/* Outline Secondary Button */
.btn-secondary {
  background-color: #ffffff;
  color: #374151;
  border-color: #d1d5db;
}

.btn-secondary:hover {
  background-color: #f3f4f6;
}
</style>
