<template>
  <AppForm id="family-form" @submit="$emit('submit')">
    <CollabsibleSection title="Family Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Employe Name"
          v-model="form.employeeId"
          url="/api/hcadmin/employees"
          label-key="name"
          value-key="employeeId"
          placeholder="Type to search employees..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode || !isCreateMode || isLocked"
          :required="false"
          :initial-label="form.employeeName"
          :rules="[required]"
          redirect-route-name="employee-detail"
        />

        <CompactField
          label="Family Name"
          v-model="form.name"
          :disabled="!isEditMode"
          required
          column-class="is-4"
          :rules="[required]"
        />

        <Dropdown
          label="Relationship"
          v-model="form.relationship"
          :options="relationshipOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          required
          column-class="is-4"
          :initial-label="form.relationship"
        />

        <Dropdown
          label="Gender"
          v-model="form.gender"
          :options="genderOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-4"
          :initial-label="form.gender"
        />

        <DatePicker
          label="Birth Date"
          v-model="form.birthDate"
          :disabled="!isEditMode"
          type="date"
          column-class="is-4"
        />

        <CompactField
          label="Birth Place"
          v-model="form.birthPlace"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <Dropdown
          label="Nationality"
          v-model="form.nationality"
          :options="nationalityOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-6"
          :initial-label="form.nationality"
        />

        <Dropdown
          label="Blood Type"
          v-model="form.bloodType"
          :options="bloodTypeOptions"
          :disabled="!isEditMode"
          column-class="is-6"
          :initial-label="form.bloodType"
        />

        <CompactField
          label="Occupation"
          v-model="form.occupation"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Family Status & Dependency" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <Dropdown
          label="Marital Status"
          v-model="form.maritalStatus"
          :options="maritalStatusOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-6"
          :initial-label="form.maritalStatus"
        />

        <DatePicker
          label="Married Date"
          v-model="form.marriedDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Dependent No"
          v-model="form.dependentNo"
          type="number"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <Dropdown
          label="Covered"
          v-model="form.isCovered"
          :options="booleanOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <Dropdown
          label="Alive Status"
          v-model="form.aliveStatus"
          :options="aliveStatusOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-6"
          :initial-label="form.aliveStatus"
        />

        <DatePicker
          label="Decease Date"
          v-model="form.deceaseDate"
          type="date"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Identification Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="NIK"
          v-model="form.nik"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Family Card No"
          v-model="form.familyCardNo"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Contact & Address" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Address"
          v-model="form.address"
          :disabled="!isEditMode"
          column-class="is-12"
        />

        <CompactField
          label="City"
          v-model="form.city"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="Zip Code"
          v-model="form.zipCode"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="Phone"
          v-model="form.phone"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="Email"
          v-model="form.email"
          type="email"
          :disabled="!isEditMode"
          column-class="is-3"
        />
      </div>
    </CollabsibleSection>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="employee"
    label="Family History"
    :entity-id="form.id"
    :show-divider="true"
    class="mt-6"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import Dropdown from '@/components/~global/Dropdown.vue';

import {
  FamilyDto,
  FamilyRelationshipEnum,
  GenderEnum,
  MaritalStatusEnum,
  AliveStatusEnum,
  NationalityEnum,
  BloodTypeEnum,
} from './family';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '../employee-detail/CollabsibleSection.vue';
import DatePicker from '@/components/~global/DatePicker.vue';

defineProps<{
  form: FamilyDto;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const relationshipOptions = Object.values(FamilyRelationshipEnum).map(
  (item) => ({
    value: item,
    label: String(item).replace(/_/g, ' '),
  })
);

const genderOptions = Object.values(GenderEnum).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));

const maritalStatusOptions = Object.values(MaritalStatusEnum).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));

const aliveStatusOptions = Object.values(AliveStatusEnum).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));

const nationalityOptions = Object.values(NationalityEnum).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));

const bloodTypeOptions = Object.values(BloodTypeEnum).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));

const booleanOptions = [
  {
    value: true,
    label: 'Yes',
  },
  {
    value: false,
    label: 'No',
  },
];
</script>

<style scoped></style>
