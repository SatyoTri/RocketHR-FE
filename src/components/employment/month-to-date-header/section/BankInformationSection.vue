<template>
  <div class="column is-12">
    <CollabsibleSection title="Bank Information" :default-open="false">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Bank Transfer Type"
          v-model="form.bankTransferType"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Bank Location"
          v-model="form.bankLocation"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <SingleSelect
          label="Employee Bank Name"
          v-model="form.bankId"
          url="/api/hcadmin/banks"
          label-key="name"
          value-key="id"
          placeholder="Type to search bank..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.bank?.name"
        />

        <CompactField
          label="Bank Code"
          v-model="form.bankCode"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Employee Account Number"
          v-model="form.bankAccount"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <SingleSelect
          label="Bank City"
          v-model="form.bankCity"
          url="/api/hcadmin/cities"
          label-key="name"
          value-key="name"
          placeholder="Select city..."
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.bankCity"
          column-class="is-6"
        />

        <CompactField
          label="Employee Account Name"
          v-model="form.accountName"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import type { MonthToDateHeader } from '../month-to-date-header';

defineProps<{
  form: MonthToDateHeader;
  isEditMode: boolean;
}>();
</script>
