<template>
  <div class="box">
    <p class="title is-5 has-text-link border-bottom pb-2 mb-4">
      Informasi Pribadi
    </p>
    <div class="columns is-multiline">
      <div class="column is-6">
        <div class="field">
          <label class="label">Nama Lengkap & Gelar</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.fullNameTitle"
              :disabled="!isEditMode"
              required
            />
          </div>
        </div>
      </div>

      <div class="column is-6">
        <div class="field">
          <label class="label">Nama KTP</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.ktpName"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-4">
        <div class="field">
          <label class="label">Nama Depan</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.firstName"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-4">
        <div class="field">
          <label class="label">Nama Tengah</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.middleName"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-4">
        <div class="field">
          <label class="label">Nama Belakang</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.lastName"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">Gender</label>
          <div class="control">
            <div
              class="select is-fullwidth"
              :class="{ 'is-disabled': !isEditMode }"
            >
              <select v-model="form.gender" :disabled="!isEditMode">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">Golongan Darah</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.bloodType"
              :disabled="!isEditMode"
              placeholder="e.g. O"
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">Tempat Lahir</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.birthPlace"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">Tanggal Lahir</label>
          <div class="control">
            <input
              class="input"
              type="date"
              v-model="form.birthDate"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">Agama</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.religion"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">Pendidikan Terakhir</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.lastEducation"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">Status Pernikahan</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.maritalStatus"
              :disabled="!isEditMode"
            />
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="field">
          <label class="label">Kewarganegaraan</label>
          <div class="control">
            <input
              class="input"
              type="text"
              v-model="form.nationality"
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
