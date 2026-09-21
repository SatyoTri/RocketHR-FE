<template>
  <CollabsibleSection title="Personal Information" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <div class="column is-12 photo-container">
        <div class="profile-photo-wrapper">
          <img
            v-if="form.photoProfile"
            :src="form.photoProfile"
            alt="Profile Photo"
            class="profile-photo"
          />
          <div v-else class="profile-photo-placeholder">
            <span>No Photo</span>
          </div>
        </div>
      </div>

      <SingleSelect
        label="Employee No"
        v-model="form.employmentId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search employment..."
        column-class="is-12"
        :searchable="false"
        :disabled="!isEditMode"
        :initial-label="form.employmentName"
        :rules="[required]"
        redirect-route-name="employment-detail"
      />

      <CompactField
        label="Full Name"
        v-model="form.name"
        :disabled="!isEditMode"
        column-class="is-4"
        :rules="[required]"
      />

      <CompactField
        label="Full Name with Title"
        v-model="form.fullNameTitle"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Name on ID Card"
        v-model="form.ktpName"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="First Name"
        v-model="form.firstName"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Middle Name"
        v-model="form.middleName"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Last Name"
        v-model="form.lastName"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Gender"
        v-model="form.gender"
        :disabled="!isEditMode"
        column-class="is-3"
        :rules="[required]"
      />

      <CompactField
        label="Blood Type"
        v-model="form.bloodType"
        :disabled="!isEditMode"
        placeholder="e.g. O"
        column-class="is-3"
      />

      <CompactField
        label="Place of Birth"
        v-model="form.birthPlace"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <DatePicker
        label="Date of Birth"
        v-model="form.birthDate"
        :disabled="!isEditMode"
        column-class="is-3"
        :rules="[required]"
      />
      <CompactField
        label="Age"
        :model-value="calculatedAge"
        :disabled="true"
        column-class="is-4"
      />

      <CompactField
        label="Religion"
        v-model="form.religion"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Highest Education"
        v-model="form.lastEducation"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Marital Status"
        v-model="form.maritalStatus"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Nationality"
        v-model="form.nationality"
        :disabled="!isEditMode"
        column-class="is-6"
      />
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from './CollabsibleSection.vue';
import { Employee } from '../Employee';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';

const props = defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

const { required } = useValidation();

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

<style scoped>
.photo-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 1.5rem;
}

.profile-photo-wrapper {
  width: 140px;
  height: 140px;
  border: 1px solid #d1d5db;
  background-color: #f3f4f6;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.profile-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-photo-placeholder {
  color: #9ca3af;
  font-size: 0.875rem;
  font-weight: 500;
}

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
