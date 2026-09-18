<template>
  <AppForm id="sla-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Code"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="Code New"
        v-model="form.codeNew"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Position Level"
        v-model="form.positionLevel"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="Position Level Description"
        v-model="form.positionLevelDescription"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Manpower Level"
        v-model="form.manpowerLevel"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <Dropdown
        label="Record Type"
        v-model="form.recordType"
        :options="recordType"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactField
        label="SLA"
        type="number"
        v-model="form.sla"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-4"
      />

      <CompactField
        label="SLA Extend"
        type="number"
        v-model="form.slaExtend"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Sequence"
        type="number"
        v-model="form.sequence"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <div class="column is-12 mt-2">
        <ToggleButton
          label="Eligible Attendance"
          v-model="form.isEligbleAttendance"
          :disabled="!isEditMode"
        />
      </div>
      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      ></SystemInfo>

      <SystemInfo
        v-if="!isEditMode"
        label="Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      ></SystemInfo>
    </div>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="work_location"
    label="SLA History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import ToggleButton from '@/components/~global/ToggleButton.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import { RecordType, type Sla } from './sla';
import Dropdown from '@/components/~global/Dropdown.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

const props = defineProps<{
  form: Sla;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const recordType = Object.values(RecordType).map((value) => ({
  label: value,
  value,
}));

const { required } = useValidation();
</script>
