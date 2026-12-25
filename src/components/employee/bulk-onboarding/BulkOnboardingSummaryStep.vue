<template>
  <div class="space-y-4">
    <div
      class="rounded-2xl border border-semantic-success-border bg-semantic-success-soft/50 p-6 text-center shadow-card"
    >
      <i class="fas fa-check-circle text-3xl text-semantic-success-ink"></i>
      <h2 class="mt-2 font-display text-lg font-bold text-ink-primary">
        Bulk Onboarding Selesai
      </h2>
      <p class="mt-1 text-xs text-ink-secondary">
        Berhasil di-commit: <strong>{{ job.committedRows }}</strong> karyawan
        &bull; Gagal/Dilewati:
        <strong>{{ (job.failedRows || 0) + (job.invalidRows || 0) }}</strong>
        baris.
      </p>
    </div>

    <div
      class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
    >
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-xs">
          <thead>
            <tr class="border-b border-border bg-surface-subtle">
              <th class="px-4 py-3 font-bold text-ink-primary">Baris</th>
              <th class="px-4 py-3 font-bold text-ink-primary">Nama</th>
              <th class="px-4 py-3 font-bold text-ink-primary">Status</th>
              <th class="px-4 py-3 font-bold text-ink-primary">NIP Dibuat</th>
              <th class="px-4 py-3 font-bold text-ink-primary">
                Assignment No
              </th>
              <th class="px-4 py-3 font-bold text-ink-primary">Keterangan</th>
              <th class="px-4 py-3 text-right font-bold text-ink-primary">
                Detail
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr v-for="row in job.rows || []" :key="row.id">
              <td class="px-4 py-2.5">#{{ row.rowNumber }}</td>
              <td class="px-4 py-2.5 font-semibold text-ink-primary">
                {{ row.fullName }}
              </td>
              <td class="px-4 py-2.5">
                <StatusBadge
                  :variant="getBulkStatusVariant(row.status)"
                  size="xs"
                >
                  {{ row.status }}
                </StatusBadge>
              </td>
              <td class="px-4 py-2.5 font-semibold">
                {{ row.createdEmployeeNo || '-' }}
              </td>
              <td class="px-4 py-2.5">
                {{ row.createdAssignmentNo || '-' }}
              </td>
              <td class="px-4 py-2.5 text-ink-muted">
                {{ row.errorMessage || 'Berhasil onboard' }}
              </td>
              <td class="px-4 py-2.5 text-right">
                <Button
                  v-if="row.createdEmployeeId"
                  color="secondary"
                  size="small"
                  @click="$emit('open-profile', row.createdEmployeeId)"
                >
                  Buka Profil
                </Button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="flex items-center justify-between">
      <Button color="secondary" size="small" @click="$emit('reset')">
        Migrasi Batch Baru
      </Button>
      <Button color="primary" size="small" @click="$emit('open-list')">
        Lihat Personal List
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from '@/components/~global/Button.vue';
import StatusBadge from '@/components/~global/StatusBadge.vue';
import { getBulkStatusVariant, type BulkJob } from './bulk-onboarding';

defineProps<{
  job: BulkJob;
}>();

defineEmits<{
  (e: 'reset'): void;
  (e: 'open-list'): void;
  (e: 'open-profile', employeeId: string): void;
}>();
</script>
