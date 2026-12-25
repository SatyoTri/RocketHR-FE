<template>
  <div class="space-y-4">
    <h2 class="font-display text-base font-bold text-ink-primary">
      2. Employment &amp; Status Kontrak
    </h2>
    <div class="columns is-multiline is-variable is-2">
      <CompactField
        label="Employee No (NIP)"
        v-model="form.employeeNo"
        placeholder="Kosongkan untuk auto-generate (EMP-000001)"
        column-class="is-4"
      />
      <SingleSelect
        label="Company (Legal Entity)"
        v-model="form.legalEntityId"
        url="/api/hcadmin/companies"
        label-key="name"
        value-key="id"
        placeholder="Pilih perusahaan..."
        :searchable="true"
        column-class="is-4"
      />
      <Dropdown
        label="Employee Status"
        v-model="form.employeeStatus"
        :options="EMPLOYEE_STATUS_OPTIONS"
        column-class="is-4"
      />
      <DatePicker
        label="Hire / Effective Date *"
        v-model="form.effectiveDate"
        column-class="is-4"
      />
      <DatePicker
        label="Start Date Contract"
        v-model="form.startDateContract"
        column-class="is-4"
      />
      <DatePicker
        label="End Date Contract"
        v-model="form.endDateContract"
        column-class="is-4"
      />
      <DatePicker
        label="End Date Probation"
        v-model="form.endDateProbationDate"
        column-class="is-4"
      />
      <CompactField
        label="Letter No (SK / PKWT)"
        v-model="form.letterNo"
        placeholder="SK-HR/2026/001"
        column-class="is-4"
      />
      <CompactField
        label="Remark"
        v-model="form.remark"
        placeholder="Catatan onboarding..."
        column-class="is-4"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import { EMPLOYEE_STATUS_OPTIONS, type OnboardingForm } from './onboarding';

const form = defineModel<OnboardingForm>({ required: true });
</script>
