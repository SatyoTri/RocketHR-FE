<template>
  <DatePicker
    label="Medical Limit Start Date"
    type="date"
    v-model="form.medicalLimitStartDate"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <DatePicker
    label="Medical Limit End Date"
    type="date"
    v-model="form.medicalLimitEndDate"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Massive Leave"
    v-model="form.massiveLeave"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Max View Page"
    v-model="form.maxViewPage"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Max View Page SPT"
    v-model="form.maxViewPageSpt"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CheckBox
    label="Email To Employee & SPV"
    v-model="form.emailToEmployeeAndSpv"
    column-class="is-4"
    :disabled="!isEditMode"
  />

  <CompactField
    label="Pension Age"
    v-model="form.pensionAge"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Pre Pension Age"
    v-model="form.prePensionAge"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <DatePicker
    label="Installed Date"
    v-model="form.installedDate"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <!-- <CompactField
    label="Dependent Age Limit"
    v-model="form.dependentAgeLimit"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="No Of Dependent"
    v-model="form.noOfDependent"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CompactField
    label="Jumlah Tanggungan Max"
    v-model="form.jumlahTanggunganMax"
    type="number"
    :disabled="!isEditMode"
    column-class="is-4"
  />

  <CheckBox
    label="Display Birthday"
    v-model="form.displayBirthday"
    column-class="is-4"
    :disabled="!isEditMode"
  /> -->

  <CompactField
    label="Email Admin Alert"
    v-model="form.emailAdminAlert"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Email Alert Period 1"
    v-model="form.emailAlertPeriod1"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Email Alert Period 2"
    v-model="form.emailAlertPeriod2"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Email Alert Period 3"
    v-model="form.emailAlertPeriod3"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="End Of Probation Months"
    v-model="form.endOfProbationMonths"
    type="number"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">
      Email & WhatsApp Template
    </h2>
  </div>

  <TextEditor
    label="Email Template Alert"
    v-model="form.emailTemplateAlert"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <TextEditor
    label="Email Template Contract"
    v-model="form.emailTemplateContract"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <TextEditor
    label="Email Template Permanent"
    v-model="form.emailTemplatePermanent"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <TextEditor
    label="WhatsApp Template Contract"
    v-model="form.whatsappTemplateContract"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <TextEditor
    label="WhatsApp Template Permanent"
    v-model="form.whatsappTemplatePermanent"
    type="textarea"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <!-- <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Company Configuration</h2>
  </div> -->
</template>

<script setup lang="ts">
import CheckBox from '@/components/~global/CheckBox.vue';
import CompactField from '@/components/~global/CompactField.vue';
import type { HASettingDTO } from '../setting';
import DatePicker from '@/components/~global/DatePicker.vue';
import TextEditor from '@/components/~global/TextEditor.vue';

defineProps<{
  form: HASettingDTO;
  isEditMode: boolean;
}>();
</script>
