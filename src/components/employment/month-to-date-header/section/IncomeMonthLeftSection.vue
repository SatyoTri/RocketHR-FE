<template>
  <div class="column is-12">
    <CollabsibleSection title="Income x Month Left" :default-open="false">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="RegGross Income Yearly"
          v-model="form.reggrossIncomeYearly"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD Net Income"
          v-model="form.ytdNetIncome"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="RegNet Income Yearly"
          v-model="form.regnetIncomeYearly"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Month Left"
          v-model="form.monthLeft"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Reg Net Income x 12"
          v-model="form.regnetIncome12"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />
      </div>
    </CollabsibleSection>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import type { MonthToDateHeader } from '../month-to-date-header';

defineProps<{
  form: MonthToDateHeader;
  isEditMode: boolean;
}>();
</script>
