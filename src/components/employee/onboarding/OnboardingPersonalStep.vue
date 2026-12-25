<template>
  <div class="space-y-4">
    <h2 class="font-display text-base font-bold text-ink-primary">
      1. Informasi Personal Karyawan
    </h2>
    <div class="columns is-multiline is-variable is-2">
      <CompactField
        label="Full Name *"
        v-model="form.name"
        placeholder="Contoh: Dimas Aditya Nugroho"
        column-class="is-6"
      />
      <Dropdown
        label="Gender"
        v-model="form.gender"
        :options="GENDER_OPTIONS"
        column-class="is-3"
      />
      <Dropdown
        label="Marital Status"
        v-model="form.maritalStatus"
        :options="MARITAL_OPTIONS"
        column-class="is-3"
      />
      <CompactField
        label="Birth Place"
        v-model="form.birthPlace"
        placeholder="Jakarta"
        column-class="is-4"
      />
      <DatePicker
        label="Birth Date"
        v-model="form.birthDate"
        column-class="is-4"
      />
      <Dropdown
        label="Religion"
        v-model="form.religion"
        :options="RELIGION_OPTIONS"
        column-class="is-4"
      />
      <CompactField
        label="Mobile Phone"
        v-model="form.mobilePhone"
        placeholder="081234567890"
        column-class="is-4"
      />
      <CompactField
        label="Personal Email"
        v-model="form.email"
        placeholder="nama@gmail.com"
        column-class="is-4"
      />
      <CompactField
        label="Office Email"
        v-model="form.officeMail"
        placeholder="nama@perusahaan.co.id"
        column-class="is-4"
      />
      <CompactField
        label="No. NIK (KTP)"
        v-model="form.ktpNo"
        placeholder="16 digit NIK"
        column-class="is-4"
      />
      <CompactField
        label="No. KK"
        v-model="form.familyCardNo"
        placeholder="16 digit No. KK"
        column-class="is-4"
      />
      <CompactField
        label="NPWP"
        v-model="form.npwp"
        placeholder="15-16 digit NPWP"
        column-class="is-4"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import {
  GENDER_OPTIONS,
  MARITAL_OPTIONS,
  RELIGION_OPTIONS,
  type OnboardingForm,
} from './onboarding';

const form = defineModel<OnboardingForm>({ required: true });
</script>
