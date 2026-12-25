<template>
  <AppForm id="work-location-form" @submit="$emit('submit')">
    <!-- SECTION 1: Information -->
    <CollabsibleSection title="Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <!-- Row 1 -->
        <CompactField
          label="Branch ID"
          v-model="form.branchId"
          :disabled="!isEditMode"
          column-class="is-6"
        />
        <CompactField
          label="Astek Base Wage"
          v-model="form.astekBaseWage"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <!-- Row 2 -->
        <CompactField
          label="Location Name"
          v-model="form.name"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />
        <ToggleButton
          label="Is Company Office?"
          v-model="form.companyOfficeFlag"
          :disabled="!isEditMode"
          column-class="is-6"
          label-key="label"
          value-key="value"
        />

        <!-- Row 3 -->
        <Dropdown
          label="Type"
          v-model="form.type"
          :options="locationType"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />
        <ToggleButton
          label="Is Not Visible?"
          v-model="form.isNotVisible"
          :disabled="!isEditMode"
          column-class="is-6"
          label-key="label"
          value-key="value"
        />

        <!-- Row 4 & onward (Left column in Salesforce) -->
        <SingleSelect
          label="Branch Class"
          v-model="form.branchClassId"
          url="/api/hcadmin/branch-classes"
          label-key="name"
          value-key="id"
          placeholder="Search branch class..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.branchClassEntity?.name || form.branchClass?.name"
          redirect-route-name="branch-class-detail"
        />

        <SingleSelect
          label="Tax Location"
          v-model="form.taxLocationId"
          url="/api/hcadmin/tax-locations"
          label-key="name"
          value-key="id"
          placeholder="Search tax location..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :rules="[required]"
          :initial-label="form.taxLocation?.name"
          redirect-route-name="tax-location-detail"
        />

        <SingleSelect
          label="Company Office"
          v-model="form.companyOfficeId"
          url="/api/hcadmin/work-locations"
          label-key="name"
          value-key="id"
          placeholder="Search parent office..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.companyOffice?.name"
        />

        <SingleSelect
          label="Group Location"
          v-model="form.groupLocationId"
          url="/api/hcadmin/group-locations"
          label-key="name"
          value-key="id"
          placeholder="Search group location..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :rules="[required]"
          :initial-label="form.groupLocation?.name"
          redirect-route-name="group-location-detail"
        />

        <CompactTextArea
          label="Description"
          v-model="form.description"
          :disabled="!isEditMode"
          column-class="is-12"
        />

        <SingleSelect
          label="Regional"
          v-model="form.regionalId"
          url="/api/hcadmin/regionals"
          label-key="name"
          value-key="id"
          placeholder="Search regional..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.regional?.name"
          redirect-route-name="regional-detail"
        />

        <SingleSelect
          label="Attendance Group"
          v-model="form.attendanceGroupId"
          url="/api/hcadmin/attendance-groups"
          label-key="name"
          value-key="id"
          placeholder="Search attendance group..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :rules="[required]"
          :initial-label="form.attendanceGroup?.name"
          redirect-route-name="attendance-group-detail"
        />

        <CompactField
          label="Latitude"
          v-model="form.lat"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="Longitude"
          v-model="form.lng"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="Tolerance in Meter"
          v-model="form.tolleranceInMeter"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="Timezone (e.g. 7 for WIB)"
          v-model="form.timezone"
          type="number"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <!-- Extra fields not shown in Salesforce screenshot -->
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

        <CompactField
          label="Fax"
          v-model="form.fax"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <ToggleButton
          label="Status (Active/Inactive)"
          v-model="form.isActive"
          :disabled="!isEditMode"
          column-class="is-3"
          label-key="label"
          value-key="value"
        />
      </div>
    </CollabsibleSection>

    <!-- SECTION 2: Address Information -->
    <CollabsibleSection title="Address Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactTextArea
          label="Address"
          v-model="form.address"
          :disabled="!isEditMode"
          :rules="[required]"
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
          :rules="[required]"
          :initial-label="form.country?.name"
          @update:modelValue="handleCountryChange"
        />

        <SingleSelect
          :key="`state-${form.countryId || 'empty'}`"
          label="State / Province"
          v-model="form.stateId"
          :url="
            form.countryId
              ? `/api/hcadmin/states?countryId=${form.countryId}`
              : '/api/hcadmin/states'
          "
          label-key="name"
          value-key="id"
          placeholder="Select state / province..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode || !form.countryId"
          :initial-label="form.state?.name"
          @update:modelValue="handleStateChange"
        />

        <SingleSelect
          :key="`city-${form.stateId || 'empty'}`"
          label="City"
          v-model="form.cityId"
          :url="
            form.stateId
              ? `/api/hcadmin/cities?stateId=${form.stateId}`
              : '/api/hcadmin/cities'
          "
          label-key="name"
          value-key="id"
          placeholder="Select city..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode || !form.stateId"
          :rules="[required]"
          :initial-label="form.city?.name"
          @update:modelValue="handleCityChange"
        />

        <SingleSelect
          :key="`district-${form.cityId || 'all'}`"
          label="District (Kecamatan)"
          v-model="form.district"
          :url="
            form.cityId
              ? `/api/hcadmin/districts?cityId=${form.cityId}`
              : '/api/hcadmin/districts'
          "
          label-key="name"
          value-key="name"
          placeholder="Select district..."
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
          placeholder="Select sub district..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.subDistrict"
          @change="handleSubDistrictChange"
        />

        <CompactField
          label="Zip Code"
          v-model="form.zipCode"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-4"
        />
      </div>
    </CollabsibleSection>

    <!-- SECTION 3: System Information -->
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
        ></SystemInfo>

        <SystemInfo
          label="Modified By"
          :name="form.modifiedBy"
          :date="form.modifiedDate"
          column-class="is-6"
        ></SystemInfo>
      </div>
    </CollabsibleSection>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="work_location"
    label="Work Location History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import { TypeLocation, type WorkLocation } from './work-location';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import ToggleButton from '@/components/~global/ToggleButton.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

const props = defineProps<{
  form: WorkLocation;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const selectedDistrictId = ref<string | null>(null);

const handleCountryChange = () => {
  props.form.stateId = null;
  props.form.cityId = null;
  props.form.district = null;
  props.form.subDistrict = null;
  selectedDistrictId.value = null;
};

const handleStateChange = () => {
  props.form.cityId = null;
  props.form.district = null;
  props.form.subDistrict = null;
  selectedDistrictId.value = null;
};

const handleCityChange = () => {
  props.form.district = null;
  props.form.subDistrict = null;
  selectedDistrictId.value = null;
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

const locationType = Object.values(TypeLocation).map((value) => ({
  label: value,
  value,
}));
</script>
