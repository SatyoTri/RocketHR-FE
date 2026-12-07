<template>
  <AppForm id="mpp-detail-form" @submit="$emit('submit')">
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Detail Name"
          v-model="form.name"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <SingleSelect
          label="MPP"
          v-model="form.mppId"
          url="/api/hcadmin/mpps"
          label-key="name"
          value-key="id"
          placeholder="Type to search MPP..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :rules="[required]"
          :initial-label="form.mppName"
          redirect-route-name="mpp-detail"
        />

        <CompactField
          label="MPP Awal"
          type="number"
          v-model.number="form.mppAwal"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CompactField
          label="MPP Switch"
          type="number"
          v-model.number="form.mppSwitch"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CompactField
          label="MPP Additional"
          type="number"
          v-model.number="form.mppAdditional"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CompactField
          label="MPE MTF"
          type="number"
          v-model.number="form.mpeMtf"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="MPE OHC"
          type="number"
          v-model.number="form.mpeOhc"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          v-if="!isEditMode"
          label="MPP Final"
          type="number"
          v-model.number="form.mppFinal"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CompactField
          v-if="!isEditMode"
          label="MPE Final"
          type="number"
          v-model.number="form.mpeFinal"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CompactField
          v-if="!isEditMode"
          label="Available"
          type="number"
          v-model.number="form.mppAvailable"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <DatePicker
          label="Start Date"
          v-model="form.startDate"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <DatePicker
          label="End Date"
          v-model="form.endDate"
          :disabled="!isEditMode"
          :rules="[required]"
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
    label="MPP Detail History"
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
import useValidation from '@/composables/validation';
import type { MppDetail } from './mpp-detail';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

const props = defineProps<{
  form: MppDetail;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
