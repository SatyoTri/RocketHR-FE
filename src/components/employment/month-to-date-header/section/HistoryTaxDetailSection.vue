<template>
  <div class="column is-12">
    <CollabsibleSection
      title="History Tax Detail Information"
      :default-open="false"
    >
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Tax Monthly RegGross Log"
          v-model="form.taxMonthlyReggrossLog"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Monthly IrregGross Adjust"
          v-model="form.taxMonthlyIrreggrossAdjust"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Monthly IrregGross Log"
          v-model="form.taxMonthlyIrreggrossLog"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Monthly RegNet Adjust"
          v-model="form.taxMonthlyRegnetAdjust"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Monthly RegNet Log"
          v-model="form.taxMonthlyRegnetLog"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Monthly IrregNet Adjust"
          v-model="form.taxMonthlyIrregnetAdjust"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Monthly IrregNet Log"
          v-model="form.taxMonthlyIrregnetLog"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Monthly RegGross Adjust"
          v-model="form.taxMonthlyReggrossAdjust"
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
