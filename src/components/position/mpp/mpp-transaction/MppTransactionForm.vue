<template>
  <AppForm id="mpp-transaction-form" @submit="$emit('submit')">
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <!-- <CompactField
          label="Request No"
          v-model="form.name"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        /> -->

        <CompactField
          label="Reference No"
          v-model="form.requestNo"
          :disabled="!isEditMode || isCreateMode"
          column-class="is-6"
        />

        <Dropdown
          label="Request Type"
          v-model="form.requestType"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="recordTypeOptions"
          :rules="[required]"
        />

        <SingleSelect
          label="MPP Group Name Destination"
          v-model="form.mppIdDest"
          url="/api/hcadmin/mpps"
          label-key="name"
          value-key="id"
          placeholder="Type to search MPP destination..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.mppDest?.name"
          redirect-route-name="mpp-detail"
          :rules="[required]"
        />

        <SingleSelect
          v-if="isSwitching"
          label="MPP Group Name Origin"
          v-model="form.mppIdSource"
          url="/api/hcadmin/mpps"
          label-key="name"
          value-key="id"
          placeholder="Type to search MPP origin..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.mppSource?.name"
          redirect-route-name="mpp-detail"
          :rules="[required]"
        />

        <CompactField
          label="MPP Awal"
          v-model.number="form.mppAwal"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="MPP Switching"
          v-model.number="form.mppSwitch"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="MPP Additional"
          v-model.number="form.mppAdditional"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="MPP Total"
          v-model.number="form.mppFinal"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="MPE Final"
          v-model.number="form.mpeFinal"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <CompactField
          label="MPP Add Changes"
          v-model.number="form.mppAddChanges"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
        />

        <DatePicker
          label="Request Date"
          v-model="form.requestDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="MPP Start Date"
          v-model="form.startDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="MPP End Date"
          v-model="form.endDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <template v-if="isSwitching">
          <CompactField
            label="MPP Awal Source"
            v-model.number="form.mppAwalSource"
            :disabled="!isEditMode"
            column-class="is-6"
            numeric-only
            :decimal-places="0"
          />

          <CompactField
            label="MPP Switch Source"
            v-model.number="form.mppSwitchSource"
            :disabled="!isEditMode"
            column-class="is-6"
            numeric-only
            :decimal-places="0"
          />

          <CompactField
            label="MPP Additional Source"
            v-model.number="form.mppAdditionalSource"
            :disabled="!isEditMode"
            column-class="is-6"
            numeric-only
            :decimal-places="0"
          />

          <CompactField
            label="MPP Final Source"
            v-model.number="form.mppFinalSource"
            :disabled="!isEditMode"
            column-class="is-6"
            numeric-only
            :decimal-places="0"
          />

          <CompactField
            label="MPE Final Source"
            v-model.number="form.mpeFinalSource"
            :disabled="!isEditMode"
            column-class="is-6"
            numeric-only
            :decimal-places="0"
          />

          <DatePicker
            label="Source Start Date"
            v-model="form.startDateSource"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <DatePicker
            label="Source End Date"
            v-model="form.endDateSource"
            :disabled="!isEditMode"
            column-class="is-6"
          />
        </template>

        <DatePicker
          label="Effective Date"
          v-model="form.effectiveDate"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <!-- <CheckBox
          label="Is Temporary"
          v-model="form.isTemporary"
          :disabled="!isEditMode"
          column-class="is-6"
        /> -->

        <CompactTextArea
          label="Remark"
          v-model="form.remark"
          :disabled="!isEditMode"
          column-class="is-12"
          :rules="[required]"
        />
      </div>
    </CollabsibleSection>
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
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="MPP"
    label="MPP Transaction History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';

import AppForm from '@/components/~global/AppForm.vue';
import CheckBox from '@/components/~global/CheckBox.vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';

import useValidation from '@/composables/validation';

import { RecordType, type MppTransaction } from './mpp-transaction';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

const props = defineProps<{
  form: MppTransaction;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const recordTypeOptions = Object.values(RecordType).map((value) => ({
  label: value,
  value,
}));

const isSwitching = computed(
  () => props.form.requestType === RecordType.Switching
);
</script>
