<template>
  <CollabsibleSection
    title="Personal Information"
    description="Description"
    :default-open="true"
  >
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Place of Birth"
        v-model="form.birthPlace"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Date of Birth"
        v-model="form.birthDate"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactField
        label="Age"
        :model-value="calculatedAge"
        :disabled="true"
        column-class="is-6"
      />

      <Dropdown
        label="Religion"
        v-model="form.religion"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="religionOptions"
        :rules="[required]"
      />

      <Dropdown
        label="Nationality"
        v-model="form.nationality"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="[
          { value: 'WNI', label: 'WNI' },
          { value: 'WNA', label: 'WNA' },
        ]"
        :rules="[required]"
      />

      <CompactField
        label="Hobby"
        v-model="form.hobby"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Work Interest"
        v-model="form.workInterest"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Race"
        v-model="form.race"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Dialect"
        v-model="form.dialect"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <Dropdown
        label="Marital Status"
        v-model="form.maritalStatus"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="maritalStatusOptions"
        :rules="[required]"
        :initial-label="form.maritalStatus"
      />

      <DatePicker
        label="Married Date"
        v-model="form.marriedDate"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactField
        label="Married"
        v-model="form.marriedPlace"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Anniversary Date"
        v-model="form.anniversaryDate"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <DatePicker
        label="Divorce Date"
        v-model="form.divorceDate"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import { Employee } from '../Employee.js';
import CollabsibleSection from './CollabsibleSection.vue';
import useValidation from '@/composables/validation.js';
import { useStorage } from '@/composables/useStorage.js';
import CompactField from '@/components/~global/CompactField.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import Dropdown from '@/components/~global/Dropdown.vue';

const props = defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

const { required } = useValidation();
const { getStorageImage } = useStorage();

const maritalStatusOptions = [
  {
    label: 'Unmaried',
    value: 'Unmaried',
  },
  {
    label: 'Married',
    value: 'Married',
  },
  {
    label: 'Widower (Male)',
    value: 'Widower (Male)',
  },
  {
    label: 'Widow (Female)',
    value: 'Widow (Female)',
  },
];

const religionOptions = [
  {
    label: 'Buddha',
    value: 'Buddha',
  },
  {
    label: 'Katolik',
    value: 'Katolik',
  },
  {
    label: 'Hindu',
    value: 'Hindu',
  },
  {
    label: 'Islam',
    value: 'Islam',
  },
  {
    label: 'Khonghucu',
    value: 'Khonghucu',
  },
];

const calculatedAge = computed({
  get() {
    if (!props.form.birthDate) return '';

    const today = new Date();
    const birthDateObj = new Date(props.form.birthDate);

    if (isNaN(birthDateObj.getTime())) return '';

    let age = today.getFullYear() - birthDateObj.getFullYear();
    const m = today.getMonth() - birthDateObj.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDateObj.getDate())) {
      age--;
    }

    return age;
  },
  set(value) {},
});
</script>
