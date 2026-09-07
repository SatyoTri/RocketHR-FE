<template>
  <div class="column is-12">
    <CollabsibleSection title="Income Detail Information" :default-open="false">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="RegGross Income"
          v-model="form.reggrossIncome"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD RegGross Income"
          v-model="form.ytdReggrossIncome"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="IrregGross Income"
          v-model="form.irreggrossIncome"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD IrregGross Income"
          v-model="form.ytdIrreggrossIncome"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="RegNet Income"
          v-model="form.regnetIncome"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD RegNet Income"
          v-model="form.ytdRegnetIncome"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="IrregNet Income"
          v-model="form.irregnetIncome"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD IrregNet Income"
          v-model="form.ytdIrregnetIncome"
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
