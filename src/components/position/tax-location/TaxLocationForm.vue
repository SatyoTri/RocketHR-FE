<template>
  <AppForm id="tax-location-form" @submit="$emit('submit')">
    <!-- General Information -->
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Tax location No"
          v-model="form.name"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <CompactField
          label="Tax Location"
          v-model="form.taxLocation"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Tax Location Tax No"
          v-model="form.taxLocationTaxNo"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="No KPP"
          v-model="form.noKpp"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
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
          redirect-route-name="employment-detail"
        />

        <CompactField
          label="Authorize Employee NPWP"
          v-model="form.taxLocationAuthorizeEmployeeNpwp"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- Address & Contact Information -->
    <CollabsibleSection
      title="Address & Contact Information"
      :default-open="true"
    >
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Tax Location Address"
          v-model="form.taxLocationAddress"
          :disabled="!isEditMode"
          column-class="is-12"
          :rules="[required]"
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
          :rules="[required]"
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
          :rules="[required]"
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
          :rules="[required]"
          :disabled="!isEditMode || !form.stateId"
          :initial-label="form.cityName"
        />

        <CompactField
          label="Zip Code"
          v-model="form.zipCode"
          :disabled="!isEditMode"
          column-class="is-4"
          :rules="[required]"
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
          label="Last Modified By"
          :name="form.modifiedBy"
          :date="form.modifiedDate"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>
  </AppForm>

  <HistoryTable
    v-if="!isEditMode && form.id"
    type="organization"
    label="Tax Location History"
    :entity-id="form.id"
    :show-divider="true"
    class="mt-3"
  />
</template>

<script setup lang="ts">
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import type { TaxLocation } from './tax-location';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

const props = defineProps<{
  form: TaxLocation;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const handleCountryChange = () => {
  props.form.stateId = null;
  props.form.cityId = null;
};

const handleStateChange = () => {
  props.form.cityId = null;
};
</script>
