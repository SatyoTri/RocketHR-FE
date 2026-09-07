<template>
  <div class="column is-12">
    <CollabsibleSection
      title="Komponen Perhitungan Pajak"
      :default-open="false"
    >
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="PTKP"
          v-model="form.ptkp"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Nett BJBT"
          v-model="form.nettBjbt"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Other PTKP"
          v-model="form.otherPtkp"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Gross BJBT"
          v-model="form.grossBjbt"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="YTD Other PTKP"
          v-model="form.ytdOtherPtkp"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
        />

        <CompactField
          label="Percentage BJBT"
          v-model="form.percentageBjbt"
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
