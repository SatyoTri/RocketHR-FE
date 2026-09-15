<template>
  <section class="report-builder-canvas">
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

      <div class="canvas-header-right is-flex is-align-items-center gap-2">
        <span v-if="fields.length" class="tag is-light is-rounded">
          <span class="icon is-small mr-1">
            <i class="fas fa-list"></i>
          </span>
          {{ fields.length }}
          {{ fields.length === 1 ? 'field' : 'fields' }}
        </span>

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

    <div class="canvas-body">
      <div class="table-container table-dropzone-wrapper">
        <table class="table is-fullwidth is-hoverable mb-0 canvas-table">
          <thead>
            <tr>
              <th width="50" class="has-text-centered">No</th>
              <th width="40"></th>
              <!-- Drag Handle -->
              <th>Field Label</th>
              <th width="150">Data Type</th>
              <th>Source</th>
              <th width="60" class="has-text-centered">Action</th>
            </tr>
          </thead>

          <VueDraggable
            v-model="fields"
            tag="tbody"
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
            <!-- Data Rows -->
            <tr
              v-for="(field, index) in fields"
              :key="field.id"
              class="canvas-field-row"
            >
              <td
                class="has-text-centered has-text-grey has-text-weight-medium"
              >
                {{ index + 1 }}
              </td>

              <td class="field-drag-handle has-text-centered">
                <span class="icon is-small">
                  <i class="fas fa-grip-vertical"></i>
                </span>
              </td>

              <td>
                <span class="field-label">{{ field.label }}</span>
              </td>

              <td>
                <span class="tag is-info is-light is-rounded field-type">
                  {{ field.dataType }}
                </span>
              </td>

              <td>
                <div class="field-source">
                  <span class="icon is-small mr-1">
                    <i class="fas fa-database"></i>
                  </span>
                  <span>
                    <template v-if="field.source === 'relation'">
                      {{ field.relationId }}
                    </template>
                    <template v-else>
                      {{ field.entityName }}
                    </template>
                    <span class="source-separator">.</span>
                    {{ field.relationId }}
                  </span>
                </div>
              </td>

              <td class="has-text-centered">
                <button
                  type="button"
                  class="delete-field button is-white is-small has-text-danger"
                  title="Remove field"
                  @click.stop="removeField(field)"
                >
                  <span class="icon is-small">
                    <i class="fas fa-xmark"></i>
                  </span>
                </button>
              </td>
            </tr>

            <!-- Empty State -->
            <tr v-if="!fields.length" class="no-drag">
              <td colspan="6" class="p-0 border-0">
                <div class="empty-dropzone">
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
              </td>
            </tr>

            <!-- Drop More Hint (When not empty) -->
            <tr v-if="fields.length" class="no-drag drop-more-row">
              <td colspan="6">
                <div class="drop-more-hint">
                  <span class="icon is-small">
                    <i class="fas fa-plus"></i>
                  </span>
                  <span> Drag more fields here </span>
                </div>
              </td>
            </tr>
          </VueDraggable>
        </table>
      </div>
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
  preview: [];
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

.table-dropzone-wrapper {
  background-color: #ffffff;
  border: 2px dashed #dfe3e8;
  border-radius: 12px;
  padding: 8px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.canvas-table th {
  color: #7a7a7a;
  font-size: 13px;
  font-weight: 600;
  border-bottom: 2px solid #f0f0f0;
}

.canvas-table td {
  vertical-align: middle;
}

.canvas-field-row {
  transition: background-color 0.2s ease;
}

.canvas-field-row:hover {
  background-color: #fcfcfc;
}

.field-drag-handle {
  color: #b5b8bd;
  cursor: grab;
}

.field-drag-handle:active {
  cursor: grabbing;
}

.canvas-field-row:hover .field-drag-handle {
  color: #7a7a7a;
}

.field-label {
  color: #363636;
  font-size: 13px;
  font-weight: 600;
}

.field-type {
  font-size: 11px;
}

.field-source {
  display: flex;
  align-items: center;
  color: #9a9a9a;
  font-size: 12px;
}

.field-source .icon {
  color: #b5b5b5;
}

.source-separator {
  margin: 0 2px;
  color: #c5c5c5;
}

.delete-field {
  opacity: 0;
  transition: opacity 0.2s ease, background-color 0.2s ease;
}

.canvas-field-row:hover .delete-field {
  opacity: 1;
}

.delete-field:hover {
  background-color: #fff5f7 !important;
}

.drop-more-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  border: 1px dashed #e2e5e9;
  border-radius: 8px;
  color: #a0a4a8;
  font-size: 12px;
  transition: border-color 0.2s ease, color 0.2s ease,
    background-color 0.2s ease;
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
  padding: 40px;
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

.empty-hint {
  display: inline-flex;
  align-items: center;
  padding: 7px 12px;
  border-radius: 6px;
  background: #f7f8fa;
  color: #9a9a9a;
  font-size: 11px;
}

.field-ghost {
  opacity: 0.35;
  background: #eef5ff !important;
}

.field-ghost td {
  border-bottom: 1px dashed #3273dc;
}

.field-dragging {
  box-shadow: 0 8px 24px rgba(10, 10, 10, 0.12);
  background-color: #ffffff;
  display: table;
}

.table-dropzone-wrapper:has(.field-dragging) {
  border-color: #3273dc;
  background-color: #f8fbff;
}

@media screen and (max-width: 768px) {
  .canvas-body {
    padding: 12px;
  }

  .canvas-header {
    padding: 10px 14px;
  }

  .canvas-header-right {
    display: none;
  }
}
</style>
