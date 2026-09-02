<template>
  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Payroll Configuration</h2>
  </div>

  <CompactField
    label="Salary Type"
    v-model="form.salaryType"
    :disabled="!isEditMode"
    column-class="is-6"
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
    label="Payslip Note"
    v-model="form.payslipNote"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">BPJS & Tax</h2>
  </div>

  <CompactField
    label="Max BPJS K"
    v-model="form.maxBpjsK"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="JK Company Element"
    v-model="form.jkcomElement"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="JK Employee Element"
    v-model="form.jkempElement"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="JKK Element"
    v-model="form.jkkElement"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="JKM Element"
    v-model="form.jkmElement"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="JHT Company Element"
    v-model="form.jhtcomElement"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="JHT Employee Element"
    v-model="form.jhtempElement"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Max BPJS JP"
    v-model="form.maxBpjsJp"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="JP Company Element"
    v-model="form.jpcomElement"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="JP Employee Element"
    v-model="form.jpempElement"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Maximal BJBT"
    v-model="form.maximalBjbt"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Percentage BJBT (%)"
    v-model="form.percentageBjbt"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Tax Penalty Percentage (%)"
    v-model="form.taxPenaltyPercentage"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="PTKP Lajang"
    v-model="form.ptkpLajang"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="PTKP Menikah"
    v-model="form.ptkpMenikah"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="PTKP Tanggungan"
    v-model="form.ptkpTanggungan"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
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
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Rounding"
    v-model="form.rounding"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Rounding Type"
    v-model="form.roundingType"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Payroll Process</h2>
  </div>

  <CheckBox
    label="Process Calculate RN"
    v-model="form.prosesCalculateRn"
    column-class="is-3"
    :disabled="!isEditMode"
  />

  <CheckBox
    label="Process Calculate IN"
    v-model="form.prosesCalculateIn"
    column-class="is-3"
    :disabled="!isEditMode"
  />

  <CheckBox
    label="Process Calculate RG"
    v-model="form.prosesCalculateRg"
    column-class="is-3"
    :disabled="!isEditMode"
  />

  <CheckBox
    label="Process Calculate IG"
    v-model="form.prosesCalculateIg"
    column-class="is-3"
    :disabled="!isEditMode"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import CheckBox from '@/components/~global/CheckBox.vue';

import type { HASettingDTO } from '../setting';

defineProps<{
  form: HASettingDTO;
  isEditMode: boolean;
}>();
</script>
