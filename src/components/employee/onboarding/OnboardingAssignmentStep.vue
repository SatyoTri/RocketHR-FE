<template>
  <div class="space-y-4">
    <div>
      <h2 class="font-display text-base font-bold text-ink-primary">
        3. Penempatan &amp; Assignment (Opsional)
      </h2>
      <p class="text-xs text-ink-muted">
        Jika diisi, sistem otomatis membuat Assignment aktif (ASG-...) dan menandai Position sebagai terpakai.
      </p>
    </div>
    <div class="columns is-multiline is-variable is-2">
      <SingleSelect
        label="Position"
        v-model="form.positionId"
        url="/api/hcadmin/positions"
        label-key="name"
        value-key="id"
        placeholder="Pilih posisi..."
        :searchable="true"
        column-class="is-6"
      />
      <SingleSelect
        label="Grade"
        v-model="form.gradeId"
        url="/api/hcadmin/grades"
        label-key="name"
        value-key="id"
        placeholder="Pilih grade..."
        :searchable="true"
        column-class="is-6"
      />
      <SingleSelect
        label="Work Location"
        v-model="form.locationId"
        url="/api/hcadmin/work-locations"
        label-key="name"
        value-key="id"
        placeholder="Pilih lokasi kerja..."
        :searchable="true"
        column-class="is-6"
      />
      <SingleSelect
        label="Attendance Group"
        v-model="form.attendanceGroupId"
        url="/api/hcadmin/attendance-groups"
        label-key="name"
        value-key="id"
        placeholder="Pilih shift / attendance group..."
        :searchable="true"
        column-class="is-6"
      />
      <SingleSelect
        label="Payroll Period"
        v-model="form.payrollPeriodId"
        url="/api/hcadmin/payroll-periods"
        label-key="name"
        value-key="id"
        placeholder="Pilih payroll period..."
        :searchable="true"
        column-class="is-6"
      />
      <SingleSelect
        label="Direct Supervisor (Employment)"
        v-model="form.directSupervisorId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Pilih atasan langsung..."
        :searchable="true"
        column-class="is-6"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import SingleSelect from '@/components/~global/SingleSelect.vue';
import type { OnboardingForm } from './onboarding';

const form = defineModel<OnboardingForm>({ required: true });
</script>
