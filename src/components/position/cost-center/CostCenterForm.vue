<template>
  <AppForm id="cost-center-form" @submit="$emit('submit')">
    <!-- General Information -->
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <Dropdown
          label="Record Type"
          v-model="form.recordType"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
          :options="recordTypeOptions"
        />

        <CompactField
          label="Name"
          v-model="form.name"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <CompactField
          label="Code"
          v-model="form.code"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <CompactField
          label="Display Order"
          type="number"
          v-model.number="form.displayOrder"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <ToggleButton
          label="Show on Report"
          v-model="form.showOnReport"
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
    label="Cost Center History"
    :entity-id="form.id"
    :show-divider="true"
    class="mt-3"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import ToggleButton from '@/components/~global/ToggleButton.vue';
import type { CostCenter } from './cost-center';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

defineProps<{
  form: CostCenter;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const recordTypeOptions = [
  { label: 'COA', value: 'COA' },
  { label: 'Cost Center', value: 'Cost Center' },
  { label: 'Location Cost Center', value: 'Location Cost Center' },
];
</script>
