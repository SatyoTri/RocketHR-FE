<template>
  <div class="box">
    <p class="title is-5 has-text-link border-bottom pb-2 mb-4">
      Informasi Kontak
    </p>
    <div class="columns is-multiline">
      <div class="column is-4">
        <div class="field">
          <label class="label">Email Pribadi</label>
          <div class="control">
            <input
              class="input"
              type="email"
              v-model="form.email"
              :disabled="!isEditMode"
              required
            />
          </div>
        </div>
      </div>

      <div class="column is-4">
        <div class="field">
          <label class="label">Email Kantor</label>
          <div class="control">
            <input
              class="input"
              type="email"
              v-model="form.officeMail"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-4">
        <div class="field">
          <label class="label">No. Telepon Rumah</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.phone"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">No. Handphone 1</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.mobilePhone1"
              :disabled="!isEditMode"
              required
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">No. Handphone 2</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.mobilePhone2"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">No. Handphone 3</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.mobilePhone3"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">Hire Date</label>
          <div class="control">
            <input
              class="input"
              type="date"
              v-model="form.hireDate"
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
