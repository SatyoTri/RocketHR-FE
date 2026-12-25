<template>
  <EmptyState
    v-if="jobs.length === 0"
    title="Belum Ada Riwayat Migrasi"
    description="Unggah file Excel atau CSV pada tab Workspace untuk memulai batch bulk onboarding."
  />

  <div
    v-else
    class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
  >
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-left text-xs">
        <thead>
          <tr class="border-b border-border bg-surface-subtle">
            <th class="px-4 py-3 font-bold text-ink-primary">File</th>
            <th class="px-4 py-3 font-bold text-ink-primary">Status</th>
            <th class="px-4 py-3 font-bold text-ink-primary">Total</th>
            <th class="px-4 py-3 font-bold text-ink-primary">Committed</th>
            <th class="px-4 py-3 font-bold text-ink-primary">
              Invalid / Failed
            </th>
            <th class="px-4 py-3 text-right font-bold text-ink-primary">
              Aksi
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/70">
          <tr v-for="job in jobs" :key="job.id" class="hover:bg-canvas/70">
            <td class="px-4 py-3 font-semibold text-ink-primary">
              {{ job.fileName }}
            </td>
            <td class="px-4 py-3">
              <StatusBadge
                :variant="getBulkStatusVariant(job.status)"
                size="xs"
              >
                {{ job.status }}
              </StatusBadge>
            </td>
            <td class="px-4 py-3">{{ job.totalRows }}</td>
            <td class="px-4 py-3 font-semibold text-semantic-success-ink">
              {{ job.committedRows }}
            </td>
            <td class="px-4 py-3 text-semantic-danger-ink">
              {{ (job.invalidRows || 0) + (job.failedRows || 0) }}
            </td>
            <td class="px-4 py-3 text-right">
              <Button
                color="secondary"
                size="small"
                @click="$emit('select-job', job.id)"
              >
                Lihat Detail
              </Button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from '@/components/~global/Button.vue';
import EmptyState from '@/components/~global/error/EmptyState.vue';
import StatusBadge from '@/components/~global/StatusBadge.vue';
import { getBulkStatusVariant, type BulkJob } from './bulk-onboarding';

defineProps<{
  jobs: BulkJob[];
}>();

defineEmits<{
  (e: 'select-job', jobId: string): void;
}>();
</script>
