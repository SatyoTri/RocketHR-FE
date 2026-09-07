<template>
  <div class="column is-12">
    <CollabsibleSection title="System Information" :default-open="false">
      <div class="columns is-multiline is-variable is-1">
        <SystemInfo
          v-if="!isEditMode"
          label="Created By"
          :name="form.createdBy"
          :date="form.createdDate"
          column-class="is-6"
        />

        <CompactField
          v-if="!isEditMode"
          label="Result YTD Header ID"
          v-model="form.extId"
          :disabled="true"
          column-class="is-6"
        />

        <SystemInfo
          v-if="!isEditMode"
          label="Last Modified By"
          :name="form.modifiedBy"
          :date="form.modifiedDate"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import type { MonthToDateHeader } from '../month-to-date-header';

defineProps<{
  form: MonthToDateHeader;
  isEditMode: boolean;
}>();
</script>
