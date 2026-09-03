<template>
  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Payroll Configuration</h2>
  </div>

  <Dropdown
    label="Salary Type"
    v-model="form.salaryType"
    :disabled="!isEditMode"
    column-class="is-6"
    :options="salaryTypeOptions"
  />

  <DatePicker
    label="Idul Fitri Date"
    type="date"
    v-model="form.idulFitriDate"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Cut Off Process Payment Date"
    v-model="form.cutOffProcessPaymentDate"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="COA Journal"
    v-model="form.coaJournal"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Journal Cost Center"
    v-model="form.journalCostCenter"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Start Year Cuti Panjang"
    v-model="form.startYearCutiPanjang"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Parameter URL"
    v-model="form.parameterUrl"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <CompactField
    label="SPT No"
    v-model="form.sptNo"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="SPT Tahun"
    v-model="form.sptTahun"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Max View Page SPT"
    v-model="form.maxViewPageSpt"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Payslip Note"
    v-model="form.payslipNote"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">BPJS & Tax</h2>
  </div>

  <CompactField
    label="Max BPJS Kesehatan"
    v-model="form.maxBpjsK"
    :disabled="!isEditMode"
    column-class="is-4"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Jaminan Kesehatan Company Element (%)"
    v-model="form.jkcomElement"
    :disabled="!isEditMode"
    column-class="is-4"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Jaminan Kesehatan Employee Element (%)"
    v-model="form.jkempElement"
    :disabled="!isEditMode"
    column-class="is-4"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Jaminan Kecelakaan Kerja Element (%)"
    v-model="form.jkkElement"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Jaminan Kematian Element (%)"
    v-model="form.jkmElement"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="JHT Company Element (%)"
    v-model="form.jhtcomElement"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="JHT Employee Element (%)"
    v-model="form.jhtempElement"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Max BPJS Jaminan Pensiun"
    v-model="form.maxBpjsJp"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Jaminan Pensiun Company Element (%)"
    v-model="form.jpcomElement"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Jaminan Pensiun Employee Element (%)"
    v-model="form.jpempElement"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Maximal BJBT"
    v-model="form.maximalBjbt"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Percentage BJBT (%)"
    v-model="form.percentageBjbt"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Tax Penalty Percentage (%)"
    v-model="form.taxPenaltyPercentage"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="PTKP Lajang"
    v-model="form.ptkpLajang"
    :disabled="!isEditMode"
    column-class="is-4"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="PTKP Menikah"
    v-model="form.ptkpMenikah"
    :disabled="!isEditMode"
    column-class="is-4"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="PTKP Tanggungan"
    v-model="form.ptkpTanggungan"
    :disabled="!isEditMode"
    column-class="is-4"
    numeric-only
    :decimal-places="2"
  />

  <CompactField
    label="Batch Per Iteration"
    v-model="form.batchPerIteration"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Round Nominal"
    v-model="form.roundNominal"
    :disabled="!isEditMode"
    column-class="is-6"
    numeric-only
    :decimal-places="0"
  />

  <Dropdown
    label="Rounding"
    v-model="form.rounding"
    :disabled="!isEditMode"
    column-class="is-6"
    :options="roundingOptions"
  />

  <Dropdown
    label="Rounding Type"
    v-model="form.roundingType"
    :disabled="!isEditMode"
    column-class="is-6"
    :options="roundingTypeOptions"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Payroll Process</h2>
  </div>

  <CheckBox
    label="Process Calculate 0 RN"
    v-model="form.prosesCalculateRn"
    column-class="is-4"
    :disabled="!isEditMode"
  />

  <CheckBox
    label="Process Calculate 0 IN"
    v-model="form.prosesCalculateIn"
    column-class="is-4"
    :disabled="!isEditMode"
  />

  <CheckBox
    label="Include Previous Tax KPP"
    v-model="form.includePreviousTaxKpp"
    column-class="is-4"
    :disabled="!isEditMode"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import CheckBox from '@/components/~global/CheckBox.vue';

import {
  Rounding,
  RoundingType,
  SalaryType,
  type HASettingDTO,
} from '../setting';
import Dropdown from '@/components/~global/Dropdown.vue';

defineProps<{
  form: HASettingDTO;
  isEditMode: boolean;
}>();

const salaryTypeOptions = Object.values(SalaryType).map((value) => ({
  label: value,
  value,
}));
const roundingOptions = Object.values(Rounding).map((value) => ({
  label: value,
  value,
}));

const roundingTypeOptions = Object.values(RoundingType).map((value) => ({
  label: value,
  value,
}));
</script>
