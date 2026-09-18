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

      <Dropdown
        label="Element Type"
        v-model="form.elementType"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="elementTypeOptions"
      />

      <CompactField
        label="Element Value Result"
        v-model="form.elementValueResult"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <Dropdown
        label="Tax"
        v-model="form.tax"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="taxOptions"
      />

      <CompactField
        label="SPT Component Group"
        v-model="form.sptComponentGroup"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CheckBox
        label="Is Net"
        v-model="form.isNet"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CheckBox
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
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="year_to_date"
    label="Year To Date Detail History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { YearToDateDetail } from './year-to-date-detail';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import CheckBox from '@/components/~global/CheckBox.vue';
import {
  ElementTypeMtd,
  TaxTypeMtd,
} from '../../month-to-date-header/month-to-date-detail/month-to-date-detail';
import { TaxStatus, TaxType } from '../../employee-payroll/employee-payroll';
import Dropdown from '@/components/~global/Dropdown.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

defineProps<{
  form: YearToDateDetail;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const elementTypeOptions = Object.values(ElementTypeMtd).map((value) => ({
  label: value,
  value,
}));

const taxOptions = Object.values(TaxTypeMtd).map((value) => ({
  label: value,
  value,
}));
</script>
