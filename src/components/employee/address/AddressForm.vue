<template>
  <AppForm id="address-form" @submit="$emit('submit')">
    <CollabsibleSection title="Address Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Full Name"
          v-model="form.employeeId"
          url="/api/hcadmin/employees"
          label-key="name"
          value-key="id"
          placeholder="Type to search employees..."
          :column-class="!isEditMode && !isCreateMode ? 'is-6' : 'is-12'"
          :searchable="true"
          :disabled="!isEditMode || !isCreateMode || isLocked"
          :rules="[required]"
          :initial-label="form.employeeName"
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
          column-class="is-6"
          :disabled="true"
          :initial-label="form.employmentName"
          redirect-route-name="employment-detail"
        />

        <Dropdown
          label="Address Status"
          v-model="form.primaryFlag"
          :options="primaryFlagOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-4"
          :initial-label="form.primaryFlag"
          :rules="[required]"
        />

        <Dropdown
          label="Address Type"
          v-model="form.type"
          :options="addressTypeOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-4"
          :initial-label="form.type"
        />

        <Dropdown
          label="Stay Status"
          v-model="form.stayStatus"
          :options="stayStatusOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-4"
          :initial-label="form.stayStatus"
          :rules="[required]"
        />

        <CompactTextArea
          label="Address"
          v-model="form.address"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>
    <CollabsibleSection title="Location Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Country"
          v-model="form.country"
          url="/api/hcadmin/countries"
          label-key="name"
          value-key="name"
          placeholder="Select country..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.country"
          @change="handleCountryChange"
        />

        <SingleSelect
          :key="`province-${selectedCountryId || 'all'}`"
          label="Province"
          v-model="form.province"
          :url="
            selectedCountryId
              ? `/api/hcadmin/states?countryId=${selectedCountryId}`
              : '/api/hcadmin/states'
          "
          label-key="name"
          value-key="name"
          placeholder="Select province..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.province"
          @change="handleProvinceChange"
        />

        <SingleSelect
          :key="`city-${selectedStateId || 'all'}`"
          label="City"
          v-model="form.city"
          :url="
            selectedStateId
              ? `/api/hcadmin/cities?stateId=${selectedStateId}`
              : '/api/hcadmin/cities'
          "
          label-key="name"
          value-key="name"
          placeholder="Select city..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.city"
          @change="handleCityChange"
        />

        <SingleSelect
          :key="`district-${selectedCityId || 'all'}`"
          label="District (Kecamatan)"
          v-model="form.district"
          :url="
            selectedCityId
              ? `/api/hcadmin/districts?cityId=${selectedCityId}`
              : '/api/hcadmin/districts'
          "
          label-key="name"
          value-key="name"
          placeholder="Select district (kecamatan)..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.district"
          @change="handleDistrictChange"
        />

        <SingleSelect
          :key="`sub-district-${selectedDistrictId || 'all'}`"
          label="Sub District (Kelurahan)"
          v-model="form.subDistrict"
          :url="
            selectedDistrictId
              ? `/api/hcadmin/sub-districts?districtId=${selectedDistrictId}`
              : '/api/hcadmin/sub-districts'
          "
          label-key="name"
          value-key="name"
          placeholder="Select sub district (kelurahan)..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.subDistrict"
          @change="handleSubDistrictChange"
        />

        <CompactField
          label="RT"
          v-model="form.rt"
          :disabled="!isEditMode"
          column-class="is-2"
        />

        <CompactField
          label="RW"
          v-model="form.rw"
          :disabled="!isEditMode"
          column-class="is-2"
        />

        <CompactField
          label="Zip Code"
          v-model="form.zipCode"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <CompactField
          label="Phone"
          v-model="form.phone"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- System Information -->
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
      </div>
    </CollabsibleSection>
  </AppForm>
  <CollabsibleSection
    v-if="!isEditMode && form.id"
    title="Address History"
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
import { ref } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import type { Address } from './address';
import { AddressType, PrimaryFlag, StayStatus } from './address';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '../employee-detail/CollabsibleSection.vue';

const props = defineProps<{
  form: Address;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const selectedCountryId = ref<string | null>(null);
const selectedStateId = ref<string | null>(null);
const selectedCityId = ref<string | null>(null);
const selectedDistrictId = ref<string | null>(null);

const handleCountryChange = (country: { id?: string } | null) => {
  selectedCountryId.value = country?.id ?? null;
  selectedStateId.value = null;
  selectedCityId.value = null;
  selectedDistrictId.value = null;
  props.form.province = null;
  props.form.city = null;
  props.form.district = null;
  props.form.subDistrict = null;
};

const handleProvinceChange = (state: { id?: string } | null) => {
  selectedStateId.value = state?.id ?? null;
  selectedCityId.value = null;
  selectedDistrictId.value = null;
  props.form.city = null;
  props.form.district = null;
  props.form.subDistrict = null;
};

const handleCityChange = (city: { id?: string } | null) => {
  selectedCityId.value = city?.id ?? null;
  selectedDistrictId.value = null;
  props.form.district = null;
  props.form.subDistrict = null;
};

const handleDistrictChange = (district: { id?: string } | null) => {
  selectedDistrictId.value = district?.id ?? null;
  props.form.subDistrict = null;
};

const handleSubDistrictChange = (subDistrict: { zipCode?: string } | null) => {
  if (subDistrict?.zipCode) {
    props.form.zipCode = subDistrict.zipCode;
  }
};

const addressTypeOptions = Object.values(AddressType).map((value) => ({
  label: value,
  value,
}));

const stayStatusOptions = Object.values(StayStatus).map((value) => ({
  label: value,
  value,
}));

const primaryFlagOptions = Object.entries(PrimaryFlag).map(
  ([label, value]) => ({
    label,
    value,
  })
);
</script>

<style scoped></style>
