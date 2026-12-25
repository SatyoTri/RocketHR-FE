<template>
  <div class="space-y-4">
    <!-- Summary KPI Strip -->
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatCard
        label="Total Baris"
        :value="job.totalRows"
        tone="primary"
        size="md"
      />
      <StatCard
        label="Valid (Siap Commit)"
        :value="job.validRows"
        tone="success"
        size="md"
      />
      <StatCard
        label="Invalid (Perlu Perbaikan)"
        :value="job.invalidRows"
        tone="danger"
        size="md"
      />
      <div class="rounded-xl border border-border bg-surface p-4 shadow-card">
        <label class="block text-[11px] font-semibold text-ink-muted">
          Password Default ESS
        </label>
        <input
          v-model="defaultEssPassword"
          type="text"
          class="mt-1 h-8 w-full rounded-lg border border-border bg-canvas px-2.5 text-xs font-medium text-ink-primary"
          placeholder="RocketHR@2026!"
        />
      </div>
    </div>

    <AlertBanner
      v-if="job.errorSummary"
      variant="warning"
      :message="job.errorSummary"
    />

    <!-- Staged Rows Table -->
    <div
      class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
    >
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-xs">
          <thead>
            <tr class="border-b border-border bg-surface-subtle">
              <th class="px-3 py-3 font-bold text-ink-primary">Baris</th>
              <th class="px-3 py-3 font-bold text-ink-primary">Status</th>
              <th class="px-3 py-3 font-bold text-ink-primary">Nama Lengkap</th>
              <th class="px-3 py-3 font-bold text-ink-primary">NIP / Status</th>
              <th class="px-3 py-3 font-bold text-ink-primary">
                Posisi &amp; Grade
              </th>
              <th class="px-3 py-3 font-bold text-ink-primary">
                Bank &amp; ESS
              </th>
              <th class="px-3 py-3 font-bold text-ink-primary">
                Pesan Validasi
              </th>
              <th class="px-3 py-3 text-right font-bold text-ink-primary">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr
              v-for="row in job.rows || []"
              :key="row.id"
              class="hover:bg-canvas/70"
            >
              <td class="px-3 py-2.5 font-semibold tabular-nums">
                #{{ row.rowNumber }}
              </td>
              <td class="px-3 py-2.5">
                <StatusBadge
                  :variant="getBulkStatusVariant(row.status)"
                  size="xs"
                >
                  {{ row.status }}
                </StatusBadge>
              </td>
              <td class="px-3 py-2.5 font-semibold text-ink-primary">
                {{ row.fullName || '-' }}
                <p class="text-[10px] font-normal text-ink-muted">
                  {{ row.officeEmail || row.personalEmail || '' }}
                </p>
              </td>
              <td class="px-3 py-2.5">
                <p>{{ row.employeeNo || '(auto)' }}</p>
                <p class="text-[10px] text-ink-muted">
                  {{ row.employeeStatus || 'Permanent' }} &bull;
                  {{ row.companyCode || '-' }}
                </p>
              </td>
              <td class="px-3 py-2.5">
                <p>{{ row.positionCode || '-' }}</p>
                <p class="text-[10px] text-ink-muted">
                  {{ row.gradeName || '-' }} &bull;
                  {{ row.workLocationCode || '-' }}
                </p>
              </td>
              <td class="px-3 py-2.5">
                <p>{{ row.bankCode || '-' }} {{ row.bankAccount || '' }}</p>
                <p class="text-[10px] text-ink-muted">
                  ESS:
                  {{
                    row.createEssAccount
                      ? row.essUsername || '(kosong)'
                      : 'Tidak'
                  }}
                </p>
              </td>
              <td
                class="max-w-[260px] px-3 py-2.5 text-[11px] text-semantic-danger-ink"
              >
                {{ row.errorMessage || '-' }}
              </td>
              <td class="px-3 py-2.5 text-right">
                <Button
                  v-if="row.status !== 'COMMITTED'"
                  color="secondary"
                  size="small"
                  @click="$emit('edit-row', row)"
                >
                  Edit
                </Button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Action Bar -->
    <div class="flex flex-wrap items-center justify-between gap-2">
      <Button color="secondary" size="small" @click="$emit('reset')">
        Unggah File Baru
      </Button>
      <Button
        color="primary"
        size="small"
        icon-left="fas fa-rocket"
        :loading="committing"
        :disabled="!job.validRows || job.validRows <= 0"
        @click="$emit('commit')"
      >
        Commit {{ job.validRows }} Baris Valid
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import AlertBanner from '@/components/~global/AlertBanner.vue';
import Button from '@/components/~global/Button.vue';
import StatCard from '@/components/~global/StatCard.vue';
import StatusBadge from '@/components/~global/StatusBadge.vue';
import {
  getBulkStatusVariant,
  type BulkJob,
  type BulkRow,
} from './bulk-onboarding';

defineProps<{
  job: BulkJob;
  committing: boolean;
}>();

defineEmits<{
  (e: 'edit-row', row: BulkRow): void;
  (e: 'reset'): void;
  (e: 'commit'): void;
}>();

const defaultEssPassword = defineModel<string>('defaultEssPassword', {
  required: true,
});
</script>
