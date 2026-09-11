<template>
  <section class="report-builder-canvas">
    <!-- Canvas Header -->
    <header class="canvas-header">
      <div class="canvas-header-left">
        <div class="canvas-title-icon">
          <span class="icon">
            <i class="fas fa-table-columns"></i>
          </span>
        </div>
        <div>
          <p class="subtitle is-7 has-text-grey mb-0">
            Build your report by dragging fields into this area
          </p>
        </div>
      </div>

      <!-- Canvas Header Right (Di Sini Tempatnya) -->
      <div class="canvas-header-right is-flex is-align-items-center gap-2">
        <span v-if="fields.length" class="tag is-light is-rounded">
          <span class="icon is-small mr-1">
            <i class="fas fa-list"></i>
          </span>
          {{ fields.length }}
          {{ fields.length === 1 ? 'field' : 'fields' }}
        </span>

        <!-- Button Preview -->
        <button
          type="button"
          class="button is-link is-outlined is-small"
          :disabled="!fields.length"
          @click="emit('preview')"
        >
          <span class="icon is-small">
            <i class="fas fa-eye"></i>
          </span>
          <span>Preview</span>
        </button>
      </div>
    </header>

    <!-- Canvas Body -->
    <div class="canvas-body">
      <VueDraggable
        v-model="fields"
        :group="{
          name: 'report-fields',
          pull: false,
          put: true,
        }"
        :animation="200"
        handle=".field-drag-handle"
        filter=".no-drag"
        item-key="id"
        class="canvas-dropzone"
        ghost-class="field-ghost"
        drag-class="field-dragging"
      >
        <!-- Selected Fields (Sekarang anak langsung dari VueDraggable) -->
        <div
          v-for="(field, index) in fields"
          :key="field.id"
          class="canvas-field"
        >
          <!-- Field Order -->
          <div class="field-order">
            {{ index + 1 }}
          </div>

          <!-- Drag Handle -->
          <div class="field-drag-handle">
            <span class="icon is-small">
              <i class="fas fa-grip-vertical"></i>
            </span>
          </div>

          <!-- Field Content -->
          <div class="field-content">
            <div class="field-main">
              <span class="field-label">
                {{ field.label }}
              </span>

              <span class="tag is-info is-light is-rounded field-type">
                {{ field.dataType }}
              </span>
            </div>

            <div class="field-source">
              <span class="icon is-small">
                <i class="fas fa-database"></i>
              </span>

              <span>
                {{ field.tableName }}

                <template v-if="field.relation">
                  <span class="source-separator">.</span>
                  {{ field.relation }}
                </template>

                <span class="source-separator">.</span>
                {{ field.columnName }}
              </span>
            </div>
          </div>

          <!-- Remove -->
          <button
            type="button"
            class="delete-field button is-white is-small"
            title="Remove field"
            @click.stop="removeField(field)"
          >
            <span class="icon is-small">
              <i class="fas fa-xmark"></i>
            </span>
          </button>
        </div>

        <!-- Add More Hint (Class no-drag agar tidak bisa di-drag) -->
        <div v-if="fields.length" class="drop-more-hint no-drag">
          <span class="icon is-small">
            <i class="fas fa-plus"></i>
          </span>
          <span> Drag more fields here </span>
        </div>

        <!-- Empty State (Class no-drag agar tidak bisa di-drag) -->
        <div v-if="!fields.length" class="empty-dropzone no-drag">
          <div class="empty-icon">
            <span class="icon is-large">
              <i class="fas fa-arrow-down"></i>
            </span>
          </div>
          <h4 class="title is-6 mb-2">Drop fields here</h4>
          <p class="has-text-grey is-size-7 mb-4">
            Drag fields from the sidebar to start building your report
          </p>
          <div class="empty-hint">
            <span class="icon is-small">
              <i class="fas fa-hand-pointer"></i>
            </span>
            <span> Select a field and drag it here </span>
          </div>
        </div>
      </VueDraggable>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { VueDraggable } from 'vue-draggable-plus';

import type { ReportField } from './report-builder';

interface Props {
  modelValue: ReportField[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  'update:modelValue': [value: ReportField[]];
  preview: []; // Add emit preview event
}>();

const fields = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const removeField = (field: ReportField) => {
  const index = fields.value.findIndex((item) => item.id === field.id);

  if (index !== -1) {
    const newFields = [...fields.value];
    newFields.splice(index, 1);
    fields.value = newFields;
  }
};
</script>

<style scoped>
.gap-2 {
  gap: 8px;
}
/* Gabungkan style selected-fields ke dalam canvas-dropzone agar layout rapi */
.canvas-dropzone {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  min-height: 100%;
  padding: 18px;
  border: 2px dashed #dfe3e8;
  border-radius: 12px;
  background-color: #ffffff;
  transition: border-color 0.2s ease, background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.report-builder-canvas {
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-height: 100vh;
  background: #f7f8fa;
  overflow: hidden;
}

.canvas-header {
  min-height: 68px;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  border-bottom: 1px solid #e8eaed;
  flex-shrink: 0;
}

.canvas-header-left {
  display: flex;
  align-items: center;
}

.canvas-title-icon {
  width: 38px;
  height: 38px;
  margin-right: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: #eff6ff;
  color: #3273dc;
}

.canvas-title-icon .icon {
  font-size: 15px;
}

.canvas-header .title {
  color: #363636;
}

.canvas-header .subtitle {
  line-height: 1.3;
}

.canvas-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  min-height: 0;
}

.canvas-dropzone:empty {
  min-height: 400px;
}

.canvas-field {
  display: flex;
  align-items: center;
  min-height: 66px;
  padding: 9px 10px;
  background: #ffffff;
  border: 1px solid #e6e8eb;
  border-radius: 9px;
  box-shadow: 0 1px 2px rgba(10, 10, 10, 0.03);
  /* cursor tidak lagi grab di seluruh blok, dibatasi di drag-handle */
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.canvas-field:hover {
  border-color: #c9d8ed;
  box-shadow: 0 3px 10px rgba(10, 10, 10, 0.06);
}

.field-order {
  width: 26px;
  height: 26px;
  margin-right: 8px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: #f5f6f8;
  color: #7a7a7a;
  font-size: 11px;
  font-weight: 600;
}

.field-drag-handle {
  width: 22px;
  margin-right: 5px;
  color: #b5b8bd;
  flex-shrink: 0;
  cursor: grab;
}

.field-drag-handle:active {
  cursor: grabbing;
}

.canvas-field:hover .field-drag-handle {
  color: #7a7a7a;
}

.field-content {
  min-width: 0;
  flex: 1;
}

.field-main {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.field-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #363636;
  font-size: 13px;
  font-weight: 600;
}

.field-type {
  flex-shrink: 0;
  font-size: 10px;
  height: 20px;
}

.field-source {
  display: flex;
  align-items: center;
  margin-top: 4px;
  color: #9a9a9a;
  font-size: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.field-source .icon {
  margin-right: 4px;
  color: #b5b5b5;
}

.source-separator {
  margin: 0 2px;
  color: #c5c5c5;
}

.delete-field {
  margin-left: 10px;
  color: #b5b5b5;
  opacity: 0;
  flex-shrink: 0;
  transition: opacity 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.canvas-field:hover .delete-field {
  opacity: 1;
}

.delete-field:hover {
  color: #f14668 !important;
  background-color: #fff5f7 !important;
}

.drop-more-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  margin-top: 10px;
  border: 1px dashed #e2e5e9;
  border-radius: 8px;
  color: #a0a4a8;
  font-size: 11px;
  transition: border-color 0.2s ease, color 0.2s ease,
    background-color 0.2s ease;
}

.drop-more-hint .icon {
  margin-right: 6px;
}

.drop-more-hint:hover {
  color: #3273dc;
  border-color: #b8ccec;
  background-color: #fafcff;
}

.empty-dropzone {
  min-height: 350px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #7a7a7a;
}

.empty-icon {
  width: 64px;
  height: 64px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #f0f5ff;
  color: #3273dc;
}

.empty-icon .icon {
  font-size: 22px;
}

.empty-dropzone .title {
  color: #4a4a4a;
}

.empty-hint {
  display: inline-flex;
  align-items: center;
  padding: 7px 12px;
  border-radius: 6px;
  background: #f7f8fa;
  color: #9a9a9a;
  font-size: 10px;
}

.empty-hint .icon {
  margin-right: 6px;
}

.field-ghost {
  opacity: 0.35;
  background: #eef5ff;
  border: 1px dashed #3273dc;
}

.field-dragging {
  box-shadow: 0 8px 24px rgba(10, 10, 10, 0.12);
  transform: rotate(1deg);
}

.canvas-dropzone:has(.field-dragging) {
  border-color: #3273dc;
  background-color: #f8fbff;
}

@media screen and (max-width: 768px) {
  .canvas-body {
    padding: 12px;
  }

  .canvas-dropzone {
    padding: 12px;
  }

  .canvas-header {
    padding: 10px 14px;
  }

  .canvas-header-right {
    display: none;
  }

  .field-source {
    max-width: 180px;
  }
}
</style>
