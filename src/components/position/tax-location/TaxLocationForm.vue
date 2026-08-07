<template>
  <div class="columns is-multiline is-variable is-1">
    <CompactField
      label="Name"
      v-model="form.name"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <CompactField
      label="Tax Location"
      v-model="form.taxLocation"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="Tax Number"
      v-model="form.taxLocationTaxNo"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="No KPP"
      v-model="form.noKpp"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="Tax Location KLU"
      v-model="form.taxLocationKlu"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="Tax Authorize"
      v-model="form.taxAuthorize"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <SingleSelect
      label="Employment"
      v-model="form.employmentId"
      url="/api/hcadmin/employments"
      label-key="name"
      value-key="id"
      placeholder="Type to search employment..."
      column-class="is-6"
      :searchable="true"
      :disabled="!isEditMode"
      :required="false"
      :initial-label="form.employmentName"
    />

    <CompactField
      label="Authorize Employee NPWP"
      v-model="form.taxLocationAuthorizeEmployeeNpwp"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="Tax Location Address"
      v-model="form.taxLocationAddress"
      :disabled="!isEditMode"
      column-class="is-12"
    />

    <SingleSelect
      label="Country"
      v-model="form.countryId"
      url="/api/hcadmin/countries"
      label-key="name"
      value-key="id"
      placeholder="Select country..."
      column-class="is-4"
      :searchable="true"
      :disabled="!isEditMode"
      :required="false"
      @update:modelValue="handleCountryChange"
      :initial-label="form.countryName"
    />

    <SingleSelect
      :key="`state-${form.countryId || 'empty'}`"
      label="State"
      v-model="form.stateId"
      :url="`/api/hcadmin/states?countryId=${form.countryId}`"
      label-key="name"
      value-key="id"
      placeholder="Select state..."
      column-class="is-4"
      :searchable="true"
      :disabled="!isEditMode || !form.countryId"
      :required="false"
      @update:modelValue="handleStateChange"
      :initial-label="form.stateName"
    />

    <SingleSelect
      :key="`city-${form.stateId || 'empty'}`"
      label="City"
      v-model="form.cityId"
      :url="`/api/hcadmin/cities?stateId=${form.stateId}`"
      label-key="name"
      value-key="id"
      placeholder="Select city..."
      column-class="is-4"
      :searchable="true"
      :disabled="!isEditMode || !form.stateId"
      :required="false"
      :initial-label="form.cityName"
    />

    <CompactField
      label="Zip Code"
      v-model="form.zipCode"
      :disabled="!isEditMode"
      column-class="is-4"
    />

    <CompactField
      label="Phone"
      v-model="form.phone"
      :disabled="!isEditMode"
      column-class="is-4"
    />

    <CompactField
      label="Location Fax"
      v-model="form.locationFax"
      :disabled="!isEditMode"
      column-class="is-4"
    />
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import type { TaxLocation } from './tax-location';
const props = defineProps<{
  form: TaxLocation;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

const handleCountryChange = () => {
  props.form.stateId = null;
  props.form.cityId = null;
};

// Reset form di bawahnya jika State diganti
const handleStateChange = () => {
  props.form.cityId = null;
};
</script>
