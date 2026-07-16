<template>
  <CollabsibleSection title="Informasi Pribadi" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Nama Lengkap"
        v-model="form.name"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />
      <CompactField
        label="Nama Lengkap & Gelar"
        v-model="form.fullNameTitle"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />
      <CompactField
        label="Nama Ktp"
        v-model="form.ktpName"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />
      <CompactField
        label="Nama Depan"
        v-model="form.firstName"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />

      <CompactField
        label="Nama Tengah"
        v-model="form.middleName"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />
      <CompactField
        label="Nama Belakang"
        v-model="form.lastName"
        :disabled="!isEditMode"
        column-class="is-4"
      />
      <CompactField
        label="Gender"
        v-model="form.gender"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CompactField
        label="Golongan Darah"
        v-model="form.bloodType"
        :disabled="!isEditMode"
        placeholder="e.g. O"
        column-class="is-3"
      />
      <CompactField
        label="Tempat Lahir"
        v-model="form.birthPlace"
        :disabled="!isEditMode"
        column-class="is-3"
      />
      <CompactField
        label="Tanggal Lahir"
        v-model="form.birthDate"
        :disabled="!isEditMode"
        type="date"
        column-class="is-3"
      />
      <CompactField
        label="Agama"
        v-model="form.religion"
        :disabled="!isEditMode"
        column-class="is-3"
      />
      <CompactField
        label="Pendidikan Terakhir"
        v-model="form.lastEducation"
        :disabled="!isEditMode"
        column-class="is-3"
      />
      <CompactField
        label="Status Pernikahan"
        v-model="form.maritalStatus"
        :disabled="!isEditMode"
        column-class="is-3"
      />
      <CompactField
        label="Kewarganegaraan"
        v-model="form.nationality"
        :disabled="!isEditMode"
        column-class="is-3"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import type { EmployeeFormState } from '../EmployeeFormTypes';
import CollabsibleSection from './CollabsibleSection.vue';

const props = defineProps<{
  form: EmployeeFormState;
  isEditMode: boolean;
}>();

const isOpen = ref(true);
</script>

<style scoped>
.border-bottom {
  border-bottom: 1px solid #e5e7eb;
}

.clickable-header {
  cursor: pointer;
  user-select: none;
}
.arrow-icon {
  font-size: 0.75rem;
  transition: transform 0.3s ease;
}

.arrow-icon.is-closed {
  transform: rotate(-90deg);
}
</style>
