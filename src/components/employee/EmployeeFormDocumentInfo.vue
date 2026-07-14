<template>
  <div class="box">
    <p class="title is-5 has-text-link border-bottom pb-2 mb-4">
      Dokumen & Legalitas
    </p>
    <div class="columns is-multiline">
      <div class="column is-4">
        <div class="field">
          <label class="label">No. Kartu Keluarga (KK)</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.familyCardNo"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-4">
        <div class="field">
          <label class="label">No. NPWP</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.npwpNo"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-4">
        <div class="field">
          <label class="label">No. NIRC (BPJS/Ketenagakerjaan)</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.nircNo"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { EmployeeFormState } from './EmployeeFormTypes';

const props = defineProps<{
  form: EmployeeFormState;
  isEditMode: boolean;
}>();
</script>
