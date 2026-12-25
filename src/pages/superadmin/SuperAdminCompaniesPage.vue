<template>
  <section class="space-y-5">
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="font-display text-2xl font-bold tracking-tight text-brand-primary">
          Manajemen Tenant (Super Admin)
        </h1>
        <p class="mt-0.5 text-xs text-ink-muted">
          Kelola perusahaan SaaS, kuota karyawan aktif, paket langganan, dan status akses tenant.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <Button
          color="secondary"
          size="small"
          icon-left="fas fa-sync-alt"
          :loading="store.loading"
          @click="loadCompanies"
        >
          Refresh
        </Button>
        <Button
          color="info"
          size="small"
          icon-left="fas fa-plus"
          @click="openCreateModal"
        >
          Tambah Perusahaan Baru
        </Button>
      </div>
    </div>

    <!-- Summary KPI Cards -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
        <p class="text-xs font-semibold text-ink-muted">Total Tenant</p>
        <p class="mt-1.5 font-display text-3xl font-extrabold tabular-nums text-brand-primary">
          {{ store.companies.length }}
        </p>
      </div>
      <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
        <p class="text-xs font-semibold text-ink-muted">Aktif / Trial</p>
        <p class="mt-1.5 font-display text-3xl font-extrabold tabular-nums text-semantic-success-ink">
          {{ activeCount }}
        </p>
      </div>
      <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
        <p class="text-xs font-semibold text-ink-muted">Suspended</p>
        <p class="mt-1.5 font-display text-3xl font-extrabold tabular-nums text-semantic-danger-ink">
          {{ suspendedCount }}
        </p>
      </div>
      <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
        <p class="text-xs font-semibold text-ink-muted">Total Karyawan Aktif</p>
        <p class="mt-1.5 font-display text-3xl font-extrabold tabular-nums text-brand-action">
          {{ totalEmployees }}
        </p>
      </div>
    </div>

    <!-- Alert Feedback -->
    <div
      v-if="feedbackMessage"
      class="flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium"
      :class="
        feedbackType === 'error'
          ? 'border-semantic-danger-border bg-semantic-danger-soft text-semantic-danger-ink'
          : 'border-semantic-success-border bg-semantic-success-soft text-semantic-success-ink'
      "
    >
      <div class="flex items-center gap-2">
        <i
          :class="
            feedbackType === 'error'
              ? 'fas fa-exclamation-circle'
              : 'fas fa-check-circle'
          "
        ></i>
        <span>{{ feedbackMessage }}</span>
      </div>
      <button
        type="button"
        class="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100"
        @click="feedbackMessage = ''"
      >
        <i class="fas fa-times"></i>
      </button>
    </div>

    <!-- Tenant Table Card -->
    <div class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <div
        v-if="store.loading"
        class="flex flex-col items-center justify-center gap-2.5 py-14 text-ink-muted"
      >
        <i class="fas fa-circle-notch fa-spin text-2xl text-brand-primary"></i>
        <p class="text-xs font-medium">Memuat daftar perusahaan...</p>
      </div>

      <EmptyState
        v-else-if="store.companies.length === 0"
        title="Belum Ada Tenant"
        description="Belum ada perusahaan tenant yang terdaftar. Klik Tambah Perusahaan Baru untuk onboarding."
      />

      <div v-else class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-sm tabular-nums">
          <thead>
            <tr class="border-b border-border bg-surface-subtle">
              <th class="px-5 py-3.5 text-xs font-bold text-ink-primary">Perusahaan</th>
              <th class="px-4 py-3.5 text-xs font-bold text-ink-primary">Kode</th>
              <th class="px-4 py-3.5 text-xs font-bold text-ink-primary">Paket</th>
              <th class="px-4 py-3.5 text-xs font-bold text-ink-primary">Kuota Karyawan</th>
              <th class="px-4 py-3.5 text-xs font-bold text-ink-primary">Status</th>
              <th class="px-5 py-3.5 text-right text-xs font-bold text-ink-primary">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr
              v-for="company in store.companies"
              :key="company.id"
              class="transition-colors hover:bg-canvas/70"
            >
              <td class="px-5 py-3.5">
                <p class="font-semibold text-ink-primary">{{ company.name }}</p>
                <p class="text-[11px] text-ink-muted">{{ company.id }}</p>
              </td>
              <td class="px-4 py-3.5">
                <span class="inline-flex rounded-md border border-border bg-surface-subtle px-2.5 py-0.5 text-xs font-semibold text-ink-primary">
                  {{ company.code }}
                </span>
              </td>
              <td class="px-4 py-3.5">
                <span class="inline-flex rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand-action">
                  {{ company.planName || company.planCode || 'Default' }}
                </span>
              </td>
              <td class="min-w-[190px] px-4 py-3.5">
                <div class="mb-1.5 flex items-center justify-between text-xs">
                  <span class="text-ink-secondary">
                    <strong class="font-semibold text-ink-primary">{{ company.activeEmployeeCount }}</strong>
                    / {{ company.maxEmployees }}
                  </span>
                  <span class="font-semibold text-ink-muted">{{ quotaPercent(company) }}%</span>
                </div>
                <div class="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                  <div
                    class="h-full rounded-full transition-all duration-300"
                    :class="quotaBarClass(company)"
                    :style="{ width: `${quotaPercent(company)}%` }"
                  ></div>
                </div>
              </td>
              <td class="px-4 py-3.5">
                <span
                  class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  :class="statusBadgeClass(company.status)"
                >
                  {{ company.status }}
                </span>
              </td>
              <td class="px-5 py-3.5 text-right">
                <div class="inline-flex items-center justify-end gap-2">
                  <Button
                    color="secondary"
                    size="small"
                    icon-left="fas fa-layer-group"
                    :disabled="store.submitting"
                    @click="openPlanModal(company)"
                  >
                    Ubah Paket
                  </Button>
                  <Button
                    v-if="company.status !== 'SUSPENDED'"
                    color="danger"
                    light
                    size="small"
                    :disabled="store.submitting"
                    @click="handleToggleStatus(company, 'SUSPENDED')"
                  >
                    Suspend
                  </Button>
                  <Button
                    v-else
                    color="success"
                    light
                    size="small"
                    :disabled="store.submitting"
                    @click="handleToggleStatus(company, 'ACTIVE')"
                  >
                    Aktifkan
                  </Button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal: Onboarding Perusahaan Baru -->
    <Teleport to="body">
      <div
        v-if="showCreateModal"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-primary/35 p-4 backdrop-blur-xs"
        @click.self="closeCreateModal"
      >
        <div
          class="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-modal"
        >
          <header class="flex items-center justify-between border-b border-border px-6 py-4">
            <div>
              <h2 class="font-display text-base font-bold text-brand-primary">
                Onboarding Perusahaan Baru
              </h2>
              <p class="mt-0.5 text-xs text-ink-muted">
                Buat tenant baru beserta akun Admin HR awal
              </p>
            </div>
            <button
              type="button"
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
              aria-label="close"
              @click="closeCreateModal"
            >
              <i class="fas fa-times text-sm"></i>
            </button>
          </header>

          <form @submit.prevent="handleCreateCompany" class="flex flex-1 flex-col overflow-hidden">
            <section class="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              <div
                v-if="modalError"
                class="flex items-start gap-2 rounded-xl border border-semantic-danger-border bg-semantic-danger-soft px-3.5 py-2.5 text-xs font-medium text-semantic-danger-ink"
              >
                <i class="fas fa-exclamation-circle mt-0.5 shrink-0"></i>
                <span>{{ modalError }}</span>
              </div>

              <div class="space-y-3">
                <p class="text-[11px] font-bold uppercase tracking-wider text-brand-action">
                  1. Informasi Perusahaan
                </p>

                <div class="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div class="sm:col-span-7">
                    <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
                      Nama Perusahaan <span class="text-semantic-danger">*</span>
                    </label>
                    <input
                      v-model="form.name"
                      class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-sm font-medium text-ink-primary placeholder:text-ink-subtle focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
                      type="text"
                      placeholder="PT Maju Bersama"
                      required
                    />
                  </div>
                  <div class="sm:col-span-5">
                    <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
                      Kode Unik <span class="text-semantic-danger">*</span>
                    </label>
                    <input
                      v-model="form.code"
                      class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-sm font-medium text-ink-primary placeholder:text-ink-subtle focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
                      type="text"
                      placeholder="MAJU"
                      required
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <Dropdown
                      label="Paket Langganan"
                      v-model="form.planCode"
                      :options="planOptions"
                    />
                  </div>
                  <div>
                    <Dropdown
                      label="Status Awal"
                      v-model="form.status"
                      :options="statusOptions"
                    />
                  </div>
                  <div>
                    <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
                      Kuota Karyawan
                    </label>
                    <input
                      v-model.number="form.maxEmployees"
                      class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-sm font-medium tabular-nums text-ink-primary focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
                      type="number"
                      min="1"
                      required
                    />
                  </div>
                </div>
              </div>

              <div class="h-px bg-border"></div>

              <div class="space-y-3">
                <p class="text-[11px] font-bold uppercase tracking-wider text-brand-action">
                  2. Akun Admin HR Pertama
                </p>

                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
                      Username Admin HR <span class="text-semantic-danger">*</span>
                    </label>
                    <input
                      v-model="form.adminUsername"
                      class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-sm font-medium text-ink-primary placeholder:text-ink-subtle focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
                      type="text"
                      placeholder="hradmin.maju"
                      required
                    />
                  </div>
                  <div>
                    <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
                      Email Admin HR <span class="text-semantic-danger">*</span>
                    </label>
                    <input
                      v-model="form.adminEmail"
                      class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-sm font-medium text-ink-primary placeholder:text-ink-subtle focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
                      type="email"
                      placeholder="hr@maju.co.id"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
                    Password Awal (min. 8 karakter) <span class="text-semantic-danger">*</span>
                  </label>
                  <input
                    v-model="form.adminPassword"
                    class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-sm font-medium text-ink-primary placeholder:text-ink-subtle focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
                    type="password"
                    minlength="8"
                    placeholder="Minimal 8 karakter"
                    required
                  />
                </div>
              </div>
            </section>

            <footer class="flex items-center justify-end gap-2 border-t border-border bg-canvas px-6 py-3.5">
              <Button color="secondary" size="small" @click="closeCreateModal">
                Batal
              </Button>
              <Button
                type="submit"
                color="primary"
                size="small"
                :loading="store.submitting"
              >
                Buat Perusahaan &amp; Seed Data Default
              </Button>
            </footer>
          </form>
        </div>
      </div>

      <!-- Modal: Ubah Paket Langganan -->
      <div
        v-if="showPlanModal && selectedCompany"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-primary/35 p-4 backdrop-blur-xs"
        @click.self="closePlanModal"
      >
        <div
          class="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-modal"
        >
          <header class="flex items-center justify-between border-b border-border px-6 py-4">
            <div>
              <h2 class="font-display text-base font-bold text-brand-primary">
                Ubah Paket Langganan
              </h2>
              <p class="mt-0.5 text-xs text-ink-muted">
                {{ selectedCompany.name }} ({{ selectedCompany.code }})
              </p>
            </div>
            <button
              type="button"
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
              aria-label="close"
              @click="closePlanModal"
            >
              <i class="fas fa-times text-sm"></i>
            </button>
          </header>

          <form @submit.prevent="handleUpdatePlan" class="flex flex-1 flex-col overflow-hidden">
            <section class="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <div
                v-if="planModalError"
                class="flex items-start gap-2 rounded-xl border border-semantic-danger-border bg-semantic-danger-soft px-3.5 py-2.5 text-xs font-medium text-semantic-danger-ink"
              >
                <i class="fas fa-exclamation-circle mt-0.5 shrink-0"></i>
                <span>{{ planModalError }}</span>
              </div>

              <div>
                <Dropdown
                  label="Paket Langganan"
                  v-model="planForm.planCode"
                  :options="planOptions"
                  @update:modelValue="onPlanCodeChange"
                />
              </div>

              <div>
                <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
                  Kuota Maksimal Karyawan
                </label>
                <input
                  v-model.number="planForm.maxEmployees"
                  class="h-9.5 w-full rounded-lg border border-border bg-surface px-3 text-sm font-medium tabular-nums text-ink-primary focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-ring/20"
                  type="number"
                  min="1"
                  required
                />
              </div>
            </section>

            <footer class="flex items-center justify-end gap-2 border-t border-border bg-canvas px-6 py-3.5">
              <Button color="secondary" size="small" @click="closePlanModal">
                Batal
              </Button>
              <Button
                type="submit"
                color="primary"
                size="small"
                :loading="store.submitting"
              >
                Simpan Paket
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
import Button from '@/components/~global/Button.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import EmptyState from '@/components/~global/error/EmptyState.vue';
import {
  CompanyStatus,
  SuperAdminCompanyDto,
  useSuperAdminCompanyStore,
} from '@/stores/superadmin/superadmin-company-store';

const store = useSuperAdminCompanyStore();

const showCreateModal = ref(false);
const modalError = ref('');
const showPlanModal = ref(false);
const planModalError = ref('');
const selectedCompany = ref<SuperAdminCompanyDto | null>(null);
const feedbackMessage = ref('');
const feedbackType = ref<'success' | 'error'>('success');

const planForm = reactive({
  planCode: 'STARTER',
  maxEmployees: 50,
});

const planOptions = [
  { value: 'STARTER', label: 'STARTER' },
  { value: 'ENTERPRISE', label: 'ENTERPRISE' },
];

const statusOptions = [
  { value: 'ACTIVE', label: 'ACTIVE' },
  { value: 'TRIAL', label: 'TRIAL' },
];

const form = reactive({
  name: '',
  code: '',
  planCode: 'STARTER',
  status: 'ACTIVE' as CompanyStatus,
  maxEmployees: 50,
  adminUsername: '',
  adminEmail: '',
  adminPassword: '',
});

const activeCount = computed(
  () => store.companies.filter((c) => c.status !== 'SUSPENDED').length
);
const suspendedCount = computed(
  () => store.companies.filter((c) => c.status === 'SUSPENDED').length
);
const totalEmployees = computed(() =>
  store.companies.reduce((sum, c) => sum + (c.activeEmployeeCount || 0), 0)
);

const loadCompanies = async () => {
  try {
    await store.fetchCompanies();
  } catch (error: any) {
    feedbackType.value = 'error';
    feedbackMessage.value =
      error?.message || 'Gagal memuat daftar tenant company.';
  }
};

const openCreateModal = () => {
  modalError.value = '';
  form.name = '';
  form.code = '';
  form.planCode = 'STARTER';
  form.status = 'ACTIVE';
  form.maxEmployees = 50;
  form.adminUsername = '';
  form.adminEmail = '';
  form.adminPassword = '';
  showCreateModal.value = true;
};

const closeCreateModal = () => {
  showCreateModal.value = false;
};

const openPlanModal = (company: SuperAdminCompanyDto) => {
  planModalError.value = '';
  selectedCompany.value = company;
  planForm.planCode = company.planCode || 'STARTER';
  planForm.maxEmployees = company.maxEmployees || (planForm.planCode === 'ENTERPRISE' ? 10000 : 50);
  showPlanModal.value = true;
};

const closePlanModal = () => {
  showPlanModal.value = false;
  selectedCompany.value = null;
};

const onPlanCodeChange = (nextPlan: string) => {
  if (nextPlan === 'ENTERPRISE' && planForm.maxEmployees <= 50) {
    planForm.maxEmployees = 10000;
  } else if (nextPlan === 'STARTER' && planForm.maxEmployees >= 10000) {
    planForm.maxEmployees = 50;
  }
};

const handleUpdatePlan = async () => {
  if (!selectedCompany.value) return;
  planModalError.value = '';
  try {
    const updated = await store.updateCompanyPlan(
      selectedCompany.value.id,
      planForm.planCode,
      planForm.maxEmployees
    );
    showPlanModal.value = false;
    feedbackType.value = 'success';
    feedbackMessage.value = `Paket perusahaan "${selectedCompany.value.name}" berhasil diubah ke ${updated?.planName || planForm.planCode}.`;
    selectedCompany.value = null;
  } catch (error: any) {
    planModalError.value =
      error?.message || 'Gagal mengubah paket langganan perusahaan.';
  }
};

const handleCreateCompany = async () => {
  modalError.value = '';
  try {
    const res = await store.createCompany({
      name: form.name.trim(),
      code: form.code.trim().toUpperCase(),
      planCode: form.planCode,
      status: form.status,
      maxEmployees: form.maxEmployees,
      adminUsername: form.adminUsername.trim(),
      adminEmail: form.adminEmail.trim(),
      adminPassword: form.adminPassword,
    });
    showCreateModal.value = false;
    feedbackType.value = 'success';
    feedbackMessage.value = `Perusahaan "${res?.company?.name}" berhasil dibuat beserta akun Admin HR "${res?.adminUsername}".`;
  } catch (error: any) {
    modalError.value = error?.message || 'Gagal membuat perusahaan baru.';
  }
};

const handleToggleStatus = async (
  company: SuperAdminCompanyDto,
  nextStatus: CompanyStatus
) => {
  try {
    await store.updateCompanyStatus(company.id, nextStatus);
    feedbackType.value = 'success';
    feedbackMessage.value =
      nextStatus === 'SUSPENDED'
        ? `Perusahaan "${company.name}" telah di-suspend dan seluruh refresh token user di-revoke.`
        : `Perusahaan "${company.name}" berhasil diaktifkan kembali.`;
  } catch (error: any) {
    feedbackType.value = 'error';
    feedbackMessage.value =
      error?.message || 'Gagal mengubah status perusahaan.';
  }
};

const quotaPercent = (company: SuperAdminCompanyDto) => {
  if (!company.maxEmployees || company.maxEmployees <= 0) return 0;
  return Math.min(
    100,
    Math.round((company.activeEmployeeCount / company.maxEmployees) * 100)
  );
};

const quotaBarClass = (company: SuperAdminCompanyDto) => {
  const pct = quotaPercent(company);
  if (pct >= 90) return 'bg-semantic-danger';
  if (pct >= 75) return 'bg-semantic-warning';
  return 'bg-brand-action';
};

const statusBadgeClass = (status: CompanyStatus) => {
  if (status === 'ACTIVE') {
    return 'bg-semantic-success-soft text-semantic-success-ink';
  }
  if (status === 'TRIAL') {
    return 'bg-semantic-warning-soft text-semantic-warning-ink';
  }
  return 'bg-semantic-danger-soft text-semantic-danger-ink';
};

onMounted(() => {
  loadCompanies();
});
</script>
