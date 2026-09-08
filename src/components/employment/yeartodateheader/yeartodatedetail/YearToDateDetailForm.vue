<template>
  <AppForm id="year-to-date-detail-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isCreateMode"
        label="Code / Name"
        v-model="form.name"
        :disabled="true"
        column-class="is-6"
      />

      <SingleSelect
        label="Payroll Element"
        v-model="form.payrollElementId"
        url="/api/hcadmin/payroll-elements"
        label-key="name"
        value-key="id"
        placeholder="Type to search payroll element..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.payrollElement?.name"
      />

      <SingleSelect
        label="YTD Header ID"
        v-model="form.ytdHeaderId"
        url="/api/hcadmin/year-to-date-headers"
        label-key="name"
        value-key="id"
        placeholder="Type to search YTD header..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.ytdHeader?.name"
        redirect-route-name="year-to-date-header-detail"
      />

      <CompactField
        label="Element Type"
        v-model="form.elementType"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Element Value Result"
        v-model="form.elementValueResult"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Tax"
        v-model="form.tax"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="SPT Component Group"
        v-model="form.sptComponentGroup"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactCheckbox
        label="Is Net"
        v-model="form.isNet"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactCheckbox
        label="Need Sync"
        v-model="form.needSync"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactTextArea
        label="Remark"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <CompactField
        v-if="!isEditMode"
        label="Ext ID"
        v-model="form.extId"
        :disabled="true"
        column-class="is-6"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Last Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { YearToDateDetail } from './year-to-date-detail';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import CompactCheckbox from '@/components/~global/CompactCheckbox.vue';

defineProps<{
  form: YearToDateDetail;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
