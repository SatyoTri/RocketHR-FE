<template>
  <AppForm id="family-form" @submit="$emit('submit')">
    <!-- 1. Family Information -->
    <CollabsibleSection title="Family Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <!-- Row 1 -->
        <SingleSelect
          label="Employee Name"
          v-model="form.employeeId"
          url="/api/hcadmin/employees"
          label-key="name"
          value-key="id"
          placeholder="Type to search employees..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode || !isCreateMode || isLocked"
          :required="false"
          :initial-label="form.employeeName"
          :rules="[required]"
          redirect-route-name="employee-detail"
        />

        <SingleSelect
          v-if="!isEditMode && !isCreateMode"
          label="Employee No"
          :model-value="form.employmentId"
          url="/api/hcadmin/employments"
          label-key="name"
          value-key="id"
          placeholder="-"
          column-class="is-4"
          :disabled="true"
          :initial-label="form.employmentName"
          redirect-route-name="employment-detail"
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
          label="Family Relationship"
          v-model="form.relationship"
          :options="relationshipOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          required
          column-class="is-4"
          :initial-label="form.relationship"
          :rules="[required]"
        />

        <!-- Row 2 -->
        <Dropdown
          label="Gender"
          v-model="form.gender"
          :options="genderOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          required
          column-class="is-4"
          :initial-label="form.gender"
          :rules="[required]"
        />

        <CompactField
          label="Child Order"
          v-model="form.childOrder"
          type="number"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <Dropdown
          label="Family Blood Type"
          v-model="form.bloodType"
          :options="bloodTypeOptions"
          :disabled="!isEditMode"
          column-class="is-4"
          :initial-label="form.bloodType"
        />

        <!-- Row 3 -->
        <CompactField
          label="Family Birth Place"
          v-model="form.birthPlace"
          :disabled="!isEditMode"
          required
          column-class="is-4"
          :rules="[required]"
        />

        <DatePicker
          label="Family Date of Birth"
          v-model="form.birthDate"
          :disabled="!isEditMode"
          type="date"
          required
          column-class="is-4"
          :rules="[required]"
        />

        <Dropdown
          label="Nationality"
          v-model="form.nationality"
          :options="nationalityOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          required
          column-class="is-4"
          :initial-label="form.nationality"
          :rules="[required]"
        />

        <!-- Row 4 -->
        <Dropdown
          label="Alive Status"
          v-model="form.aliveStatus"
          :options="aliveStatusOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          required
          column-class="is-4"
          :initial-label="form.aliveStatus"
        />

        <DatePicker
          label="Family Decease Date"
          v-model="form.deceaseDate"
          type="date"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CompactField
          label="Family Medical Status"
          v-model="form.medicalStatus"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <!-- Row 5 -->
        <CompactField
          label="Family Occupation"
          v-model="form.occupation"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CompactField
          label="Family Last Education"
          v-model="form.lastEducation"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <Dropdown
          label="Marital Status"
          v-model="form.maritalStatus"
          :options="maritalStatusOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          required
          column-class="is-4"
          :initial-label="form.maritalStatus"
          :rules="[required]"
        />

        <!-- Row 6 -->
        <DatePicker
          label="Married Date"
          v-model="form.marriedDate"
          type="date"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <DatePicker
          label="Divorce Date"
          v-model="form.divorceDate"
          type="date"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <div class="column is-4"></div>

        <!-- Row 7 -->
        <CompactTextArea
          label="Remark"
          v-model="form.remark"
          type="textarea"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>

    <!-- 2. Family Identity Card Information -->
    <CollabsibleSection
      title="Family Identity Card Information"
      :default-open="true"
    >
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="No. KK"
          v-model="form.familyCardNo"
          :disabled="!isEditMode"
          required
          column-class="is-6"
          :rules="[required]"
        />

        <CompactField
          label="No. NIK"
          v-model="form.nik"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="No. NPWP"
          v-model="form.npwpNo"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="No. Passport"
          v-model="form.passportNo"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- 3. Address Information -->
    <CollabsibleSection title="Address Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="City"
          v-model="form.city"
          url="/api/hcadmin/cities"
          label-key="name"
          value-key="name"
          placeholder="Select city..."
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.city"
          column-class="is-6"
        />

        <CompactField
          label="Zip Code"
          v-model="form.zipCode"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Family Address"
          v-model="form.address"
          type="textarea"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>

    <!-- 4. Contact Information -->
    <CollabsibleSection title="Contact Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Phone"
          v-model="form.phone"
          :disabled="!isEditMode"
          column-class="is-6"
          type="number"
        />

        <CompactField
          label="Email"
          v-model="form.email"
          type="email"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- 5. Insurance Information -->
    <CollabsibleSection title="Insurance Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Faskes Tingkat Satu"
          v-model="form.faskesTingkatSatu"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Faskes Dokter Gigi"
          v-model="form.faskesDokterGigi"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- 6. System Information -->
    <CollabsibleSection
      v-if="!isEditMode"
      title="System Information"
      :default-open="false"
    >
      <div class="columns is-multiline is-variable is-1">
        <SystemInfo
          label="Created By"
          :name="form.createdBy"
          :date="form.createdDate"
          column-class="is-6"
        />

        <SystemInfo
          label="Modified By"
          :name="form.modifiedBy"
          :date="form.modifiedDate"
          column-class="is-6"
        />

        <CompactField
          label="External ID"
          v-model="form.id"
          :disabled="true"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>
  </AppForm>

  <CollabsibleSection
    v-if="!isEditMode && form.id"
    title="Family History"
    :default-open="false"
  >
    <HistoryTable
      type="employee"
      label=""
      :entity-id="form.id"
      :show-divider="true"
    />
  </CollabsibleSection>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '../employee-detail/CollabsibleSection.vue';
import DatePicker from '@/components/~global/DatePicker.vue';

import {
  FamilyDto,
  FamilyRelationshipEnum,
  GenderEnum,
  MaritalStatusEnum,
  AliveStatusEnum,
  NationalityEnum,
  BloodTypeEnum,
} from './family';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';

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
</script>
