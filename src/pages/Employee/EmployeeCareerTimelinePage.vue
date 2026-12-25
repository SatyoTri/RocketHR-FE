<template>
  <section class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-display text-lg font-bold text-ink-primary">
          Career Timeline
        </h2>
        <p class="text-xs text-ink-muted">
          Linimasa kronologis riwayat karir, penempatan, pengajuan mutasi/promosi, dan catatan disiplin.
        </p>
      </div>
      <Button
        color="secondary"
        size="small"
        icon-left="fas fa-sync-alt"
        :loading="loading"
        @click="loadTimeline"
      >
        Refresh
      </Button>
    </div>

    <div
      v-if="loading"
      class="flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface py-12 text-ink-muted shadow-card"
    >
      <i class="fas fa-circle-notch fa-spin text-xl text-brand-primary"></i>
      <span class="text-xs">Memuat linimasa karir...</span>
    </div>

    <EmptyState
      v-else-if="items.length === 0"
      title="Belum Ada Riwayat Karir"
      description="Belum ada data employment, penempatan, atau peristiwa karir tercatat untuk karyawan ini."
    />

    <div v-else class="rounded-2xl border border-border bg-surface p-6 shadow-card">
      <ol class="relative space-y-5 border-l-2 border-border pl-6">
        <li v-for="item in items" :key="item.id" class="relative">
          <span
            class="absolute -left-[33px] top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-surface text-[10px] text-white"
            :class="badgeDotClass(item.eventType)"
          >
            <i :class="eventIcon(item.eventType)"></i>
          </span>

          <div
            class="cursor-pointer rounded-xl border border-border bg-canvas/50 p-4 transition-colors hover:border-brand-primary/40 hover:bg-surface"
            @click="item.routePath && router.push(item.routePath)"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span
                  class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                  :class="badgePillClass(item.eventType)"
                >
                  {{ item.eventType.replace('_', ' ') }}
                </span>
                <span class="text-xs font-semibold tabular-nums text-ink-muted">
                  {{ item.eventDate }}
                </span>
              </div>
              <span
                v-if="item.referenceNo"
                class="rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-semibold text-ink-primary"
              >
                {{ item.referenceNo }}
              </span>
            </div>

            <h3 class="mt-2 font-display text-sm font-bold text-ink-primary">
              {{ item.title }}
            </h3>
            <p v-if="item.subtitle" class="mt-0.5 text-xs font-medium text-ink-secondary">
              {{ item.subtitle }}
            </p>
            <p v-if="item.details" class="mt-1 text-xs text-ink-muted">
              {{ item.details }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import Button from '@/components/~global/Button.vue';
import EmptyState from '@/components/~global/error/EmptyState.vue';
import type { DefaultResponse } from '@/types/response';

interface CareerTimelineItem {
  id: string;
  eventType: string;
  eventDate: string;
  title: string;
  subtitle?: string;
  details?: string;
  referenceNo?: string;
  status?: string;
  routePath?: string;
}

const route = useRoute();
const router = useRouter();
const loading = ref(false);
const items = ref<CareerTimelineItem[]>([]);

const loadTimeline = async () => {
  const employeeId = route.params.id as string;
  if (!employeeId) return;
  loading.value = true;
  try {
    const res = await api.get<any, DefaultResponse<CareerTimelineItem[]>>(
      `/api/hcadmin/employees/${employeeId}/career-timeline`
    );
    items.value = res?.data ?? [];
  } finally {
    loading.value = false;
  }
};

const eventIcon = (type: string) => {
  switch (type) {
    case 'HIRE':
      return 'fas fa-user-check';
    case 'EMPLOYMENT':
      return 'fas fa-id-card';
    case 'ASSIGNMENT':
      return 'fas fa-briefcase';
    case 'ASSIGNMENT_REQUEST':
      return 'fas fa-exchange-alt';
    case 'DISCIPLINE':
      return 'fas fa-exclamation-triangle';
    case 'TERMINATION':
      return 'fas fa-sign-out-alt';
    default:
      return 'fas fa-circle';
  }
};

const badgeDotClass = (type: string) => {
  switch (type) {
    case 'HIRE':
      return 'bg-semantic-success';
    case 'DISCIPLINE':
    case 'TERMINATION':
      return 'bg-semantic-danger';
    case 'ASSIGNMENT_REQUEST':
      return 'bg-semantic-warning';
    default:
      return 'bg-brand-primary';
  }
};

const badgePillClass = (type: string) => {
  switch (type) {
    case 'HIRE':
      return 'bg-semantic-success-soft text-semantic-success-ink';
    case 'DISCIPLINE':
    case 'TERMINATION':
      return 'bg-semantic-danger-soft text-semantic-danger-ink';
    case 'ASSIGNMENT_REQUEST':
      return 'bg-semantic-warning-soft text-semantic-warning-ink';
    default:
      return 'bg-brand-soft text-brand-action';
  }
};

onMounted(() => {
  loadTimeline();
});
</script>
