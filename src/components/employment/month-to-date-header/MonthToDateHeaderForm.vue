<template>
  <AppForm id="month-to-date-header-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <GeneralInformationSection
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        :is-employment-locked="isEmploymentLocked"
      />

      <CurrentAssignmentSection :form="form" :is-edit-mode="isEditMode" />

      <InformationTaxSummarySection :form="form" :is-edit-mode="isEditMode" />

      <InformationPayslipSection :form="form" :is-edit-mode="isEditMode" />

      <TaxCalculationSection :form="form" :is-edit-mode="isEditMode" />

      <IncomeDetailSection :form="form" :is-edit-mode="isEditMode" />

      <TaxDetailSection :form="form" :is-edit-mode="isEditMode" />

      <IncomeMonthLeftSection :form="form" :is-edit-mode="isEditMode" />

      <BankInformationSection :form="form" :is-edit-mode="isEditMode" />

      <HistoryTaxDetailSection :form="form" :is-edit-mode="isEditMode" />

      <SystemInformationSection :form="form" :is-edit-mode="isEditMode" />
    </div>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="month_to_date"
    label="Month To Date Header History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import AppForm from '@/components/~global/AppForm.vue';
import type { MonthToDateHeader } from './month-to-date-header';

import GeneralInformationSection from './section/GeneralInformationSection.vue';
import CurrentAssignmentSection from './section/CurrentAssignmentSection.vue';
import InformationTaxSummarySection from './section/InformationTaxSummarySection.vue';
import InformationPayslipSection from './section/InformationPayslipSection.vue';
import TaxCalculationSection from './section/TaxCalculationSection.vue';
import IncomeDetailSection from './section/IncomeDetailSection.vue';
import TaxDetailSection from './section/TaxDetailSection.vue';
import IncomeMonthLeftSection from './section/IncomeMonthLeftSection.vue';
import BankInformationSection from './section/BankInformationSection.vue';
import HistoryTaxDetailSection from './section/HistoryTaxDetailSection.vue';
import SystemInformationSection from './section/SystemInformationSection.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

defineProps<{
  form: MonthToDateHeader;
  isEditMode: boolean;
  isCreateMode: boolean;
  isEmploymentLocked?: boolean;
}>();

defineEmits(['submit']);
</script>
