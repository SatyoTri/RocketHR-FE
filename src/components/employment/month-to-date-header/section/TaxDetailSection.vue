<template>
  <div class="column is-12">
    <CollabsibleSection title="Tax Detail Information" :default-open="false">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Tax Monthly RegGross"
          v-model="form.taxMonthlyReggross"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD Tax RegGross"
          v-model="form.ytdTaxReggross"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Monthly IrregGross"
          v-model="form.taxMonthlyIrreggross"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD Tax IrregGross"
          v-model="form.ytdTaxIrreggross"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Monthly RegNet"
          v-model="form.taxMonthlyRegnet"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD Tax RegNet"
          v-model="form.ytdTaxRegnet"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Monthly IrregNet"
          v-model="form.taxMonthlyIrregnet"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD Tax IrregNet"
          v-model="form.ytdTaxIrregnet"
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
