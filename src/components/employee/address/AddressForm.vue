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
          column-class="is-12"
          :searchable="true"
          :disabled="!isEditMode || !isCreateMode || isLocked"
          :rules="[required]"
          :initial-label="form.employeeName"
          redirect-route-name="employee-detail"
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
        <CompactField
          label="Country"
          v-model="form.country"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CompactField
          label="Province"
          v-model="form.province"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CompactField
          label="City"
          v-model="form.city"
          :disabled="!isEditMode"
          column-class="is-4"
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
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="employee"
    label="Address History"
    :entity-id="form.id"
    :show-divider="true"
    class="mt-6"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import type { Address } from './address';
import { AddressType, PrimaryFlag, StayStatus } from './address';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '../employee-detail/CollabsibleSection.vue';

defineProps<{
  form: Address;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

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
