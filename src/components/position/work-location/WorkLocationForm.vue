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
          :initial-label="form.branchClass?.name"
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
          column-class="is-6"
        />

        <div class="column is-6">
          <div class="columns is-multiline is-variable is-1">
            <CompactField
              label="City"
              v-model="form.cityId"
              label-key="name"
              value-key="id"
              column-class="is-12"
              :disabled="!isEditMode"
              :rules="[required]"
              :initial-label="form.cityId"
            />
            <CompactField
              label="Zip Code"
              v-model="form.zipCode"
              :disabled="!isEditMode"
              :rules="[required]"
              column-class="is-12"
            />
          </div>
        </div>

        <CompactField
          label="State / Province"
          v-model="form.stateId"
          label-key="name"
          value-key="id"
          column-class="is-6"
          :disabled="!isEditMode"
          :initial-label="form.stateId"
        />

        <CompactField
          label="Country"
          v-model="form.countryId"
          label-key="name"
          value-key="id"
          column-class="is-6"
          :disabled="!isEditMode"
          :rules="[required]"
          :initial-label="form.countryId"
        />

        <CompactField
          label="District"
          v-model="form.district"
          label-key="name"
          value-key="id"
          column-class="is-6"
          :disabled="!isEditMode"
          :initial-label="form.district"
        />

        <CompactField
          label="Sub District"
          v-model="form.subDistrict"
          label-key="name"
          value-key="id"
          column-class="is-6"
          :disabled="!isEditMode"
          :initial-label="form.subDistrict"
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

defineProps<{
  form: WorkLocation;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const locationType = Object.values(TypeLocation).map((value) => ({
  label: value,
  value,
}));
</script>
