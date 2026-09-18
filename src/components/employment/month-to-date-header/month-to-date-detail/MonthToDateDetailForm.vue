<template>
  <AppForm id="month-to-date-detail-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <!-- ==================== ELEMENT ==================== -->

      <SingleSelect
        label="Element Name"
        v-model="form.elementId"
        url="/api/hcadmin/payroll-elements"
        label-key="name"
        value-key="id"
        placeholder="Type to search element..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.element?.name"
        :rules="[required]"
        redirect-route-name="payroll-element-detail"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="Element Name (Text)"
        v-model="form.elementName"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <Dropdown
        label="Payroll Element"
        v-model="form.payrollElement"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="payrollElementOptions"
      />

      <Dropdown
        label="Element Type"
        v-model="form.elementType"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="elementTypeOptions"
      />

      <Dropdown
        label="Tax"
        v-model="form.tax"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="taxTypeOptions"
      />

      <CheckBox
        label="Is Net"
        v-model="form.isNet"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- ==================== VALUE ==================== -->

      <CompactField
        label="Element Value"
        v-model="form.elementValue"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Element Value (Full)"
        v-model="form.elementValueFull"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="Total Element Value"
        v-model="form.totalElementValue"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Previous Element Value Result"
        v-model="form.previousElementValueResult"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <!-- ==================== GROUP & ACCOUNTING ==================== -->

      <CompactField
        label="Element Group (Text)"
        v-model="form.elementGroup"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="Element Group"
        v-model="form.elementGroupFormula"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="SPT Component Group Text"
        v-model="form.sptComponentGroupText"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="SPT Component Group"
        v-model="form.sptComponentGroup"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Budget Item Code"
        v-model="form.elementCoa"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Parent Cost Center"
        v-model="form.parentCostCenter"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- ==================== PAYROLL CONFIGURATION ==================== -->

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="Payroll Element Formula"
        v-model="form.payrollElementFormula"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="RowNum"
        v-model="form.rowNum"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CheckBox
        label="On Pay Slip"
        v-model="form.onPaySlip"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CheckBox
        label="On Report"
        v-model="form.onReport"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CheckBox
        label="Is BPJS Component"
        v-model="form.isBpjsGroup"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CheckBox
        label="Different"
        v-model="form.different"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CheckBox
        label="Cek Beda Element Type"
        v-model="form.isDifferentType"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- ==================== DATE ==================== -->

      <DatePicker
        label="Payment Start Date"
        type="datetime"
        v-model="form.paymentStartDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Effective Date"
        type="datetime"
        v-model="form.effectiveDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- ==================== HEADER ==================== -->

      <SingleSelect
        label="Pre MTD Header ID"
        v-model="form.monthlyHeaderId"
        url="/api/hcadmin/month-to-date-headers"
        label-key="name"
        value-key="id"
        placeholder="Type to search header..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.monthlyHeader?.name"
        redirect-route-name="month-to-date-header-detail"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="Pre MTD Detail ID"
        v-model="form.preMtdDetailId"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- ==================== YTDH INFORMATION ==================== -->

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="YTDH Company Name"
        v-model="form.ytdhCompanyName"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="YTDH Current Year"
        v-model="form.ytdhCurrentYear"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="YTDH Employee No"
        v-model="form.ytdhEmployeeNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="YTDH Employee Name"
        v-model="form.ytdhEmployeeName"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="YTDH Position Name"
        v-model="form.ytdhPositionName"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="YTDH Organization Name"
        v-model="form.ytdhOrganizationName"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="YTDH Payroll Group"
        v-model="form.ytdhPayrollGroup"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        v-if="!isCreateMode && !isEditMode"
        label="YTDH Employee No ID"
        v-model="form.ytdhEmployeeNo"
        :disabled="true"
        column-class="is-6"
      />

      <!-- ==================== OTHER ==================== -->

      <CompactTextArea
        label="Remark"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- ==================== SYSTEM INFO ==================== -->

      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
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
    type="month_to_date"
    label="Month To Date Detail History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import AppForm from '@/components/~global/AppForm.vue';
import CheckBox from '@/components/~global/CheckBox.vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';

import useValidation from '@/composables/validation';

import {
  ElementTypeMtd,
  PayrollElement,
  TaxTypeMtd,
  type MonthToDateDetail,
} from './month-to-date-detail';
import HistoryTable from '@/components/history/HistoryTable.vue';

defineProps<{
  form: MonthToDateDetail;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const payrollElementOptions = Object.values(PayrollElement).map((value) => ({
  label: value,
  value,
}));

const elementTypeOptions = Object.values(ElementTypeMtd).map((value) => ({
  label: value,
  value,
}));

const taxTypeOptions = Object.values(TaxTypeMtd).map((value) => ({
  label: value,
  value,
}));
</script>
