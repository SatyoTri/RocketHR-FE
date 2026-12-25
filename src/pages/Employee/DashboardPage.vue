<template>
  <section class="space-y-5">
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="font-display text-2xl font-bold tracking-tight text-brand-primary">
          Personal Dashboard
        </h1>
        <p class="mt-0.5 text-xs text-ink-muted">
          Ringkasan demografi karyawan, status kontrak &amp; probation, serta kelengkapan data personal.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <Button
          color="secondary"
          size="small"
          icon-left="fas fa-sync-alt"
          :loading="loading"
          @click="loadSummary"
        >
          Refresh
        </Button>
        <Button
          color="secondary"
          size="small"
          icon-left="fas fa-file-upload"
          @click="router.push('/employee/import')"
        >
          Import Karyawan
        </Button>
        <Button
          color="info"
          size="small"
          icon-left="fas fa-magic"
          @click="router.push('/employee/onboarding')"
        >
          Onboarding Wizard
        </Button>
        <Button
          color="primary"
          size="small"
          icon-left="fas fa-user-plus"
          @click="router.push('/employee/create')"
        >
          Tambah Karyawan
        </Button>
      </div>
    </div>

    <!-- Error state -->
    <div
      v-if="errorMessage"
      class="flex items-center justify-between gap-3 rounded-xl border border-semantic-danger-border bg-semantic-danger-soft px-4 py-3 text-xs font-medium text-semantic-danger-ink"
    >
      <div class="flex items-center gap-2">
        <i class="fas fa-exclamation-circle"></i>
        <span>{{ errorMessage }}</span>
      </div>
      <button type="button" class="cursor-pointer opacity-70 hover:opacity-100" @click="errorMessage = ''">
        <i class="fas fa-times"></i>
      </button>
    </div>

    <!-- Loading skeleton -->
    <div
      v-if="loading && !summary"
      class="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-border bg-surface py-16 text-ink-muted shadow-card"
    >
      <i class="fas fa-circle-notch fa-spin text-2xl text-brand-primary"></i>
      <p class="text-xs font-medium">Memuat ringkasan data personal...</p>
    </div>

    <template v-else-if="summary">
      <!-- KPI Cards -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          class="cursor-pointer rounded-2xl border border-border bg-surface p-5 shadow-card transition-colors hover:border-brand-primary/40"
          @click="router.push('/employee/list')"
        >
          <div class="flex items-center justify-between">
            <p class="text-xs font-semibold text-ink-muted">Total Personal</p>
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand-action">
              <i class="fas fa-users text-sm"></i>
            </span>
          </div>
          <p class="mt-2 font-display text-3xl font-extrabold tabular-nums text-brand-primary">
            {{ summary.totalEmployees }}
          </p>
          <p class="mt-1 text-[11px] text-ink-muted">
            {{ summary.activeEmployments }} aktif di Employment &bull; {{ summary.newHiresThisMonth }} baru bulan ini
          </p>
        </div>

        <div
          class="cursor-pointer rounded-2xl border border-border bg-surface p-5 shadow-card transition-colors hover:border-brand-primary/40"
          @click="router.push('/employment/employment-list')"
        >
          <div class="flex items-center justify-between">
            <p class="text-xs font-semibold text-ink-muted">Tetap vs Kontrak</p>
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-semantic-success-soft text-semantic-success-ink">
              <i class="fas fa-id-badge text-sm"></i>
            </span>
          </div>
          <p class="mt-2 font-display text-3xl font-extrabold tabular-nums text-semantic-success-ink">
            {{ summary.permanentCount }}
            <span class="text-lg font-bold text-ink-subtle">/ {{ summary.contractCount }}</span>
          </p>
          <p class="mt-1 text-[11px] text-ink-muted">
            Karyawan Tetap vs Kontrak (PKWT)
          </p>
        </div>

        <div
          class="cursor-pointer rounded-2xl border border-border bg-surface p-5 shadow-card transition-colors hover:border-brand-primary/40"
          @click="router.push('/position/positions')"
        >
          <div class="flex items-center justify-between">
            <p class="text-xs font-semibold text-ink-muted">Posisi Vacant</p>
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-semantic-warning-soft text-semantic-warning-ink">
              <i class="fas fa-briefcase text-sm"></i>
            </span>
          </div>
          <p class="mt-2 font-display text-3xl font-extrabold tabular-nums text-semantic-warning-ink">
            {{ summary.vacantPositions }}
            <span class="text-sm font-semibold text-ink-subtle">/ {{ summary.totalPositions }}</span>
          </p>
          <p class="mt-1 text-[11px] text-ink-muted">
            {{ summary.totalOrganizations }} unit organisasi terdaftar
          </p>
        </div>

        <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <div class="flex items-center justify-between">
            <p class="text-xs font-semibold text-ink-muted">Kelengkapan Profil</p>
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand-primary">
              <i class="fas fa-check-double text-sm"></i>
            </span>
          </div>
          <p class="mt-2 font-display text-3xl font-extrabold tabular-nums text-brand-action">
            {{ summary.profileCompletenessAvg }}%
          </p>
          <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
            <div
              class="h-full rounded-full bg-brand-action transition-all duration-300"
              :style="{ width: `${summary.profileCompletenessAvg}%` }"
            ></div>
          </div>
        </div>
      </div>

      <!-- Breakdown Row: Gender & Division -->
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <!-- Gender Breakdown -->
        <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <h2 class="font-display text-sm font-bold text-ink-primary">
            Komposisi Gender
          </h2>
          <p class="mt-0.5 text-xs text-ink-muted">
            Distribusi karyawan berdasarkan jenis kelamin
          </p>

          <div v-if="summary.genderBreakdown.length === 0" class="py-8 text-center text-xs text-ink-muted">
            Belum ada data karyawan.
          </div>
          <div v-else class="mt-4 space-y-3">
            <div v-for="item in summary.genderBreakdown" :key="item.label">
              <div class="mb-1 flex items-center justify-between text-xs">
                <span class="font-semibold text-ink-primary">{{ item.label }}</span>
                <span class="tabular-nums text-ink-muted">
                  {{ item.count }} ({{ percentOf(item.count, summary.totalEmployees) }}%)
                </span>
              </div>
              <div class="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                <div
                  class="h-full rounded-full bg-brand-primary transition-all duration-300"
                  :style="{ width: `${percentOf(item.count, summary.totalEmployees)}%` }"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Division Breakdown -->
        <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="font-display text-sm font-bold text-ink-primary">
                Distribusi per Divisi / Organisasi
              </h2>
              <p class="mt-0.5 text-xs text-ink-muted">
                Berdasarkan penempatan Assignment aktif
              </p>
            </div>
            <button
              type="button"
              class="cursor-pointer text-xs font-semibold text-brand-action hover:underline"
              @click="router.push('/position/organization/structure')"
            >
              Org Structure &rarr;
            </button>
          </div>

          <div v-if="summary.divisionBreakdown.length === 0" class="py-8 text-center text-xs text-ink-muted">
            Belum ada data penempatan organisasi.
          </div>
          <div v-else class="mt-4 space-y-3">
            <div v-for="item in summary.divisionBreakdown" :key="item.label">
              <div class="mb-1 flex items-center justify-between text-xs">
                <span class="truncate font-semibold text-ink-primary">{{ item.label }}</span>
                <span class="shrink-0 tabular-nums text-ink-muted">
                  {{ item.count }} org ({{ percentOf(item.count, totalDivisionCount) }}%)
                </span>
              </div>
              <div class="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                <div
                  class="h-full rounded-full bg-brand-action transition-all duration-300"
                  :style="{ width: `${percentOf(item.count, totalDivisionCount)}%` }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Alerts Row: Expiring Contracts/Probation, Certifications, Birthdays -->
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <!-- Expiring Contracts & Probation -->
        <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <div class="flex items-center justify-between">
            <h2 class="font-display text-sm font-bold text-ink-primary">
              Kontrak &amp; Probation Berakhir
            </h2>
            <span class="rounded-full bg-semantic-warning-soft px-2 py-0.5 text-[11px] font-semibold text-semantic-warning-ink">
              &le; 90 hari
            </span>
          </div>

          <div v-if="summary.expiringContracts.length === 0" class="py-8 text-center text-xs text-ink-muted">
            Tidak ada kontrak atau probation yang segera berakhir.
          </div>
          <ul v-else class="mt-3 divide-y divide-border/70">
            <li
              v-for="item in summary.expiringContracts"
              :key="`${item.recordId}-${item.category}`"
              class="flex items-center justify-between gap-2 py-2.5"
            >
              <div
                class="min-w-0 flex-1 cursor-pointer"
                @click="router.push(`/employment/employment-list/${item.recordId}`)"
              >
                <p class="truncate text-xs font-semibold text-ink-primary hover:text-brand-primary">
                  {{ item.employeeName }}
                </p>
                <p class="truncate text-[11px] text-ink-muted">
                  {{ item.employeeNo || '-' }} &bull; {{ item.category }} ({{ item.expiryDate }})
                </p>
              </div>
              <div class="flex shrink-0 items-center gap-1.5">
                <span
                  class="rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums"
                  :class="
                    item.daysRemaining <= 14
                      ? 'bg-semantic-danger-soft text-semantic-danger-ink'
                      : 'bg-semantic-warning-soft text-semantic-warning-ink'
                  "
                >
                  {{ item.daysRemaining < 0 ? 'Lewat' : `${item.daysRemaining}h` }}
                </span>
                <button
                  type="button"
                  class="cursor-pointer rounded-md border border-border bg-canvas px-2 py-0.5 text-[11px] font-semibold text-brand-primary hover:border-brand-primary"
                  title="Tindak lanjut kontrak / probation"
                  @click.stop="openContractAction(item)"
                >
                  Tindak Lanjut
                </button>
              </div>
            </li>
          </ul>
        </div>

        <!-- Expiring Certifications -->
        <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <div class="flex items-center justify-between">
            <h2 class="font-display text-sm font-bold text-ink-primary">
              Sertifikasi Akan Kedaluwarsa
            </h2>
            <span class="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand-action">
              &le; 180 hari
            </span>
          </div>

          <div v-if="summary.expiringCertifications.length === 0" class="py-8 text-center text-xs text-ink-muted">
            Semua sertifikasi karyawan masih aktif &gt; 6 bulan.
          </div>
          <ul v-else class="mt-3 divide-y divide-border/70">
            <li
              v-for="item in summary.expiringCertifications"
              :key="item.recordId"
              class="flex cursor-pointer items-center justify-between gap-2 py-2.5 transition-colors hover:bg-canvas/70"
              @click="router.push(`/employee/certification/${item.recordId}`)"
            >
              <div class="min-w-0">
                <p class="truncate text-xs font-semibold text-ink-primary">
                  {{ item.title }}
                </p>
                <p class="truncate text-[11px] text-ink-muted">
                  {{ item.employeeName }} &bull; Exp: {{ item.expiryDate }}
                </p>
              </div>
              <span class="shrink-0 rounded-full bg-semantic-warning-soft px-2 py-0.5 text-[11px] font-semibold tabular-nums text-semantic-warning-ink">
                {{ item.daysRemaining < 0 ? 'Expired' : `${item.daysRemaining}h` }}
              </span>
            </li>
          </ul>
        </div>

        <!-- Birthdays This Month -->
        <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <div class="flex items-center justify-between">
            <h2 class="font-display text-sm font-bold text-ink-primary">
              Ulang Tahun Bulan Ini
            </h2>
            <span class="rounded-full bg-semantic-success-soft px-2 py-0.5 text-[11px] font-semibold text-semantic-success-ink">
              {{ summary.upcomingBirthdays.length }} orang
            </span>
          </div>

          <div v-if="summary.upcomingBirthdays.length === 0" class="py-8 text-center text-xs text-ink-muted">
            Tidak ada karyawan berulang tahun bulan ini.
          </div>
          <ul v-else class="mt-3 divide-y divide-border/70">
            <li
              v-for="item in summary.upcomingBirthdays"
              :key="item.employeeId"
              class="flex cursor-pointer items-center justify-between gap-2 py-2.5 transition-colors hover:bg-canvas/70"
              @click="router.push(`/employee/${item.employeeId}`)"
            >
              <div class="min-w-0">
                <p class="truncate text-xs font-semibold text-ink-primary">
                  {{ item.employeeName }}
                </p>
                <p class="text-[11px] text-ink-muted">
                  Tanggal {{ item.dayOfMonth }} ({{ item.birthDate }})
                </p>
              </div>
              <i class="fas fa-birthday-cake text-sm text-brand-action"></i>
            </li>
          </ul>
        </div>
      </div>
    </template>

    <!-- Modal: Quick Contract / Probation Action -->
    <Teleport to="body">
      <div
        v-if="showContractModal && selectedContract"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-primary/35 p-4 backdrop-blur-xs"
        @click.self="showContractModal = false"
      >
        <div class="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface shadow-modal">
          <header class="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h2 class="font-display text-base font-bold text-brand-primary">
                Tindak Lanjut Kontrak / Probation
              </h2>
              <p class="text-xs text-ink-muted">
                {{ selectedContract.employeeName }} ({{ selectedContract.employeeNo }})
              </p>
            </div>
            <button
              type="button"
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted hover:bg-surface-subtle"
              @click="showContractModal = false"
            >
              <i class="fas fa-times text-sm"></i>
            </button>
          </header>

          <form @submit.prevent="submitContractAction" class="space-y-4 px-5 py-4">
            <div>
              <label class="mb-1 block text-xs font-semibold text-ink-muted">Pilih Aksi</label>
              <select
                v-model="contractForm.action"
                class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-xs font-medium text-ink-primary"
              >
                <option value="EXTEND_CONTRACT">Perpanjang Kontrak (PKWT)</option>
                <option value="CONVERT_PERMANENT">Angkat Karyawan Tetap (PKWTT)</option>
              </select>
            </div>

            <div v-if="contractForm.action === 'EXTEND_CONTRACT'" class="grid grid-cols-2 gap-3">
              <div>
                <label class="mb-1 block text-xs font-semibold text-ink-muted">Status Kontrak</label>
                <input
                  v-model="contractForm.employeeStatus"
                  type="text"
                  class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-xs text-ink-primary"
                  placeholder="Contract 2"
                />
              </div>
              <div>
                <label class="mb-1 block text-xs font-semibold text-ink-muted">Berakhir Baru *</label>
                <input
                  v-model="contractForm.endDateContract"
                  type="date"
                  required
                  class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-xs text-ink-primary"
                />
              </div>
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-ink-muted">No. Surat / SK</label>
              <input
                v-model="contractForm.letterNo"
                type="text"
                class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-xs text-ink-primary"
                placeholder="SK-HR/2026/..."
              />
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-ink-muted">Catatan</label>
              <textarea
                v-model="contractForm.remark"
                rows="2"
                class="w-full rounded-lg border border-border bg-surface p-2.5 text-xs text-ink-primary"
                placeholder="Catatan perpanjangan / pengangkatan..."
              ></textarea>
            </div>

            <footer class="flex items-center justify-end gap-2 border-t border-border pt-3">
              <Button color="secondary" size="small" @click="showContractModal = false">
                Batal
              </Button>
              <Button type="submit" color="primary" size="small" :loading="submittingContract">
                Simpan Perubahan
              </Button>
            </footer>
          </form>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import Button from '@/components/~global/Button.vue';
import type { DefaultResponse } from '@/types/response';

interface LabelCountDto {
  label: string;
  count: number;
}

interface ExpiringItemDto {
  recordId: string;
  employeeId?: string;
  employeeNo?: string;
  employeeName: string;
  category: string;
  title: string;
  expiryDate: string;
  daysRemaining: number;
}

interface BirthdayItemDto {
  employeeId: string;
  employeeName: string;
  birthDate: string;
  dayOfMonth: number;
}

interface EmployeeDashboardSummary {
  totalEmployees: number;
  activeEmployments: number;
  permanentCount: number;
  contractCount: number;
  otherStatusCount: number;
  newHiresThisMonth: number;
  totalPositions: number;
  vacantPositions: number;
  totalOrganizations: number;
  profileCompletenessAvg: number;
  genderBreakdown: LabelCountDto[];
  divisionBreakdown: LabelCountDto[];
  expiringContracts: ExpiringItemDto[];
  expiringCertifications: ExpiringItemDto[];
  upcomingBirthdays: BirthdayItemDto[];
}

const router = useRouter();
const { notify } = useNotify();
const loading = ref(false);
const errorMessage = ref('');
const summary = ref<EmployeeDashboardSummary | null>(null);

const showContractModal = ref(false);
const submittingContract = ref(false);
const selectedContract = ref<ExpiringItemDto | null>(null);
const contractForm = reactive({
  action: 'EXTEND_CONTRACT',
  employeeStatus: 'Contract 2',
  endDateContract: '',
  letterNo: '',
  remark: '',
});

const openContractAction = (item: ExpiringItemDto) => {
  selectedContract.value = item;
  contractForm.action = 'EXTEND_CONTRACT';
  contractForm.employeeStatus = 'Contract 2';
  contractForm.endDateContract = '';
  contractForm.letterNo = '';
  contractForm.remark = '';
  showContractModal.value = true;
};

const submitContractAction = async () => {
  if (!selectedContract.value) return;
  submittingContract.value = true;
  try {
    await api.post(
      `/api/hcadmin/employments/${selectedContract.value.recordId}/contract-action`,
      {
        action: contractForm.action,
        employeeStatus: contractForm.employeeStatus || undefined,
        endDateContract: contractForm.endDateContract || undefined,
        letterNo: contractForm.letterNo || undefined,
        remark: contractForm.remark || undefined,
      }
    );
    showContractModal.value = false;
    notify({
      type: 'success',
      message:
        contractForm.action === 'CONVERT_PERMANENT'
          ? `${selectedContract.value.employeeName} berhasil diangkat menjadi Karyawan Tetap (PKWTT).`
          : `Kontrak ${selectedContract.value.employeeName} berhasil diperpanjang.`,
    });
    await loadSummary();
  } catch (err: any) {
    notify({
      type: 'error',
      message: err?.message || 'Gagal memproses tindak lanjut kontrak.',
    });
  } finally {
    submittingContract.value = false;
  }
};

const totalDivisionCount = computed(() =>
  (summary.value?.divisionBreakdown ?? []).reduce((sum, i) => sum + i.count, 0)
);

const percentOf = (count: number, total: number) => {
  if (!total || total <= 0) return 0;
  return Math.round((count / total) * 100);
};

const loadSummary = async () => {
  loading.value = true;
  errorMessage.value = '';
  try {
    const res = await api.get<any, DefaultResponse<EmployeeDashboardSummary>>(
      '/api/hcadmin/employees/dashboard-summary'
    );
    summary.value = res?.data ?? null;
  } catch (err: any) {
    errorMessage.value = err?.message || 'Gagal memuat ringkasan dashboard personal.';
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadSummary();
});
</script>
