<template>
  <AppForm id="mpp-form" @submit="$emit('submit')">
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="MPP Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-4"
      />

      <Dropdown
        label="MPP Type"
        v-model="form.type"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-4"
        :options="mppType"
      />

      <SingleSelect
        label="Company Office"
        v-model="form.companyOfficeId"
        url="/api/hcadmin/work-locations"
        label-key="name"
        value-key="id"
        placeholder="Type to search company office..."
        column-class="is-4"
        :searchable="true"
        :disabled="!isEditMode"
        :rules="[required]"
        :initial-label="form.companyOffice?.name"
        redirect-route-name="work-location-detail"
      />

      <SingleSelect
        label="Position Group"
        v-model="form.positionGroupId"
        url="/api/hcadmin/position-groups"
        label-key="name"
        value-key="id"
        placeholder="Type to search position group..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :rules="[required]"
        :initial-label="form.positionGroup?.name"
        redirect-route-name="position-group-detail"
      />

      <SingleSelect
        label="PIC Position"
        v-model="form.picPositionId"
        url="/api/hcadmin/positions"
        label-key="name"
        value-key="id"
        placeholder="Type to search PIC position..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.picPosition?.name"
        redirect-route-name="position-detail"
      />

      <DatePicker
        label="Start Date"
        v-model="form.startDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="End Date"
        v-model="form.endDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />
      </div>
    </CollabsibleSection>
    <CollabsibleSection
      v-if="!isEditMode"
      title="System Information"
      :default-open="false"
    >
      <div class="columns is-multiline is-variable is-1">
        <SystemInfo label="Created By" :name="form.createdBy" :date="form.createdDate" column-class="is-6" />
        <SystemInfo label="Modified By" :name="form.modifiedBy" :date="form.modifiedDate" column-class="is-6" />
      </div>
    </CollabsibleSection>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="MPP"
    label="MPP History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import useValidation from '@/composables/validation';
import { MppType, type MPP } from './mpp';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

const props = defineProps<{
  form: MPP;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const mppType = Object.values(MppType).map((value) => ({
  label: value,
  value,
}));

const { required } = useValidation();
</script>
