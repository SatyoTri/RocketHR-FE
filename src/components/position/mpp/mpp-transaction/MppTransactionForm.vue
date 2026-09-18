<template>
  <AppForm id="mpp-transaction-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <Dropdown
        label="Record Type"
        v-model="form.recordType"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="recordTypeOptions"
        :rules="[required]"
      />

      <CompactField
        label="Reference No"
        v-model="form.referenceNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <SingleSelect
        label="MPP Group Name Destination"
        v-model="form.mppDestinationId"
        url="/api/hcadmin/mpps"
        label-key="name"
        value-key="id"
        placeholder="Type to search MPP destination..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.mppDestination?.name"
        redirect-route-name="mpp-detail"
        :rules="[required]"
      />

      <SingleSelect
        v-if="isSwitching"
        label="MPP Group Name Origin"
        v-model="form.mppOriginId"
        url="/api/hcadmin/mpps"
        label-key="name"
        value-key="id"
        placeholder="Type to search MPP origin..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.mppOrigin?.name"
        redirect-route-name="mpp-detail"
        :rules="[required]"
      />

      <CompactField
        label="MPP Total"
        v-model="form.mppTotal"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
        :rules="[required]"
      />

      <DatePicker
        label="Request Date"
        v-model="form.requestDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Effective Date"
        v-model="form.effectiveDate"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CheckBox
        label="Is Temporary"
        v-model="form.isTemporary"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactTextArea
        label="Remark"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-12"
        :rules="[required]"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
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
  () => props.form.recordType === RecordType.Switching
);
</script>
