<template>
  <CollabsibleSection title="Personal Information" :default-open="true">
    <div class="columns is-multiline is-variable is-1">
      <MultipleSelect
        label="Peers (Coworkers)"
        v-model="form.peerIds"
        url="/api/hcadmin/employees"
        label-key="name"
        value-key="employeeId"
        placeholder="Type to search employees..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode"
        :required="false"
      />

      <CompactField
        label="Full Name"
        v-model="form.name"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />

      <CompactField
        label="Full Name with Title"
        v-model="form.fullNameTitle"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />

      <CompactField
        label="Name on ID Card"
        v-model="form.ktpName"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />

      <CompactField
        label="First Name"
        v-model="form.firstName"
        :disabled="!isEditMode"
        required
        column-class="is-4"
      />

      <CompactField
        label="Middle Name"
        v-model="form.middleName"
        :disabled="!isEditMode"
        required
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

      <CompactField
        label="Date of Birth"
        v-model="form.birthDate"
        :disabled="!isEditMode"
        type="date"
        column-class="is-3"
      />

      <CompactField
        label="Religion"
        v-model="form.religion"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CompactField
        label="Highest Education"
        v-model="form.lastEducation"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CompactField
        label="Marital Status"
        v-model="form.maritalStatus"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CompactField
        label="Nationality"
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
import CollabsibleSection from './CollabsibleSection.vue';
import { Employee } from '../Employee';
import MultipleSelect from '@/components/~global/MultipleSelect.vue';

const props = defineProps<{
  form: Employee;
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
