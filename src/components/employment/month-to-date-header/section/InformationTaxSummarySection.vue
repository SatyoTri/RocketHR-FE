<template>
  <div class="column is-12">
    <CollabsibleSection title="Information" :default-open="false">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="YTD Tax Allowance"
          v-model="form.ytdTaxAllowance"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD Tax Gross"
          v-model="form.ytdTaxGross"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Allowance"
          v-model="form.taxAllowance"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Tax Gross"
          v-model="form.taxGross"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Tax Allowance Ex-Employee"
          v-model="form.taxAllowanceExEmployee"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Penalty"
          v-model="form.taxPenalty"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax File No."
          v-model="form.taxFileNo"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Total Tax"
          v-model="form.totalTax"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD_PKP"
          v-model="form.ytdAgentPkp"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Tax Saving"
          v-model="form.taxSaving"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="PKP"
          v-model="form.agentPkp"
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
