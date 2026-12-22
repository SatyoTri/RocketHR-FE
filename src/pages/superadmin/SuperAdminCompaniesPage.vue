<template>
  <div class="superadmin-page container is-fluid px-0 py-0">
    <!-- Header -->
    <div
      class="is-flex is-justify-content-space-between is-align-items-center is-flex-wrap-wrap mb-5"
    >
      <div>
        <h1 class="title is-4 mb-1 has-text-weight-bold">
          Manajemen Tenant (Super Admin)
        </h1>
        <p class="subtitle is-6 has-text-grey mb-0">
          Kelola perusahaan SaaS, kuota karyawan aktif, paket langganan, dan
          status akses tenant.
        </p>
      </div>
      <div class="buttons mt-2">
        <button
          class="button is-light"
          :class="{ 'is-loading': store.loading }"
          @click="loadCompanies"
        >
          <span class="icon is-small"><i class="fas fa-sync-alt"></i></span>
          <span>Refresh</span>
        </button>
        <button
          class="button is-info has-text-weight-semibold"
          @click="openCreateModal"
        >
          <span class="icon is-small"><i class="fas fa-plus"></i></span>
          <span>Tambah Perusahaan Baru</span>
        </button>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="columns is-variable is-3 mb-4">
      <div class="column">
        <div class="box summary-card">
          <p class="is-size-7 has-text-grey">Total Tenant</p>
          <p class="title is-4 mb-0">{{ store.companies.length }}</p>
        </div>
      </div>
      <div class="column">
        <div class="box summary-card">
          <p class="is-size-7 has-text-grey">Aktif / Trial</p>
          <p class="title is-4 mb-0 has-text-success">{{ activeCount }}</p>
        </div>
      </div>
      <div class="column">
        <div class="box summary-card">
          <p class="is-size-7 has-text-grey">Suspended</p>
          <p class="title is-4 mb-0 has-text-danger">{{ suspendedCount }}</p>
        </div>
      </div>
      <div class="column">
        <div class="box summary-card">
          <p class="is-size-7 has-text-grey">Total Karyawan Aktif</p>
          <p class="title is-4 mb-0 has-text-info">{{ totalEmployees }}</p>
        </div>
      </div>
    </div>

    <!-- Alert Feedback -->
    <div
      v-if="feedbackMessage"
      class="notification is-light mb-4"
      :class="feedbackType === 'error' ? 'is-danger' : 'is-success'"
    >
      <button class="delete" @click="feedbackMessage = ''"></button>
      {{ feedbackMessage }}
    </div>

    <!-- Tenant Table -->
    <div class="box p-4">
      <div v-if="store.loading" class="has-text-centered py-6">
        <span class="icon is-large has-text-info">
          <i class="fas fa-spinner fa-spin fa-2x"></i>
        </span>
        <p class="mt-2 has-text-grey is-size-7">Memuat daftar perusahaan...</p>
      </div>

      <div v-else-if="store.companies.length === 0" class="has-text-centered py-6">
        <p class="has-text-grey">Belum ada perusahaan tenant yang terdaftar.</p>
      </div>

      <div v-else class="table-container">
        <table class="table is-fullwidth is-hoverable is-striped is-vcentered">
          <thead>
            <tr>
              <th>Perusahaan</th>
              <th>Kode</th>
              <th>Paket</th>
              <th>Kuota Karyawan</th>
              <th>Status</th>
              <th class="has-text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="company in store.companies" :key="company.id">
              <td>
                <p class="has-text-weight-semibold mb-0">{{ company.name }}</p>
                <p class="is-size-7 has-text-grey">{{ company.id }}</p>
              </td>
              <td>
                <span class="tag is-light has-text-weight-semibold">
                  {{ company.code }}
                </span>
              </td>
              <td>
                <span class="tag is-info is-light">
                  {{ company.planName || company.planCode || 'Default' }}
                </span>
              </td>
              <td style="min-width: 180px">
                <div class="is-flex is-justify-content-space-between is-size-7 mb-1">
                  <span>
                    <strong>{{ company.activeEmployeeCount }}</strong> /
                    {{ company.maxEmployees }}
                  </span>
                  <span>{{ quotaPercent(company) }}%</span>
                </div>
                <progress
                  class="progress is-small mb-0"
                  :class="quotaBarClass(company)"
                  :value="company.activeEmployeeCount"
                  :max="Math.max(company.maxEmployees, 1)"
                ></progress>
              </td>
              <td>
                <span class="tag has-text-weight-semibold" :class="statusTagClass(company.status)">
                  {{ company.status }}
                </span>
              </td>
              <td class="has-text-right">
                <button
                  v-if="company.status !== 'SUSPENDED'"
                  class="button is-small is-danger is-light"
                  :disabled="store.submitting"
                  @click="handleToggleStatus(company, 'SUSPENDED')"
                >
                  Suspend
                </button>
                <button
                  v-else
                  class="button is-small is-success is-light"
                  :disabled="store.submitting"
                  @click="handleToggleStatus(company, 'ACTIVE')"
                >
                  Aktifkan
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal: Onboarding Perusahaan Baru -->
    <div class="modal" :class="{ 'is-active': showCreateModal }">
      <div class="modal-background" @click="closeCreateModal"></div>
      <div class="modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title is-size-5 has-text-weight-bold">
            Onboarding Perusahaan Baru
          </p>
          <button
            class="delete"
            aria-label="close"
            @click="closeCreateModal"
          ></button>
        </header>

        <form @submit.prevent="handleCreateCompany">
          <section class="modal-card-body">
            <div
              v-if="modalError"
              class="notification is-danger is-light is-size-7 p-3 mb-4"
            >
              {{ modalError }}
            </div>

            <p class="is-size-7 has-text-weight-bold has-text-info mb-3">
              1. INFORMASI PERUSAHAAN
            </p>
            <div class="columns is-variable is-2 mb-0">
              <div class="column is-7">
                <div class="field">
                  <label class="label is-small">Nama Perusahaan *</label>
                  <input
                    v-model="form.name"
                    class="input is-small"
                    type="text"
                    placeholder="PT Maju Bersama"
                    required
                  />
                </div>
              </div>
              <div class="column is-5">
                <div class="field">
                  <label class="label is-small">Kode Unik *</label>
                  <input
                    v-model="form.code"
                    class="input is-small"
                    type="text"
                    placeholder="MAJU"
                    required
                  />
                </div>
              </div>
            </div>

            <div class="columns is-variable is-2 mb-3">
              <div class="column is-4">
                <div class="field">
                  <label class="label is-small">Paket Langganan</label>
                  <div class="select is-small is-fullwidth">
                    <select v-model="form.planCode">
                      <option value="STARTER">STARTER</option>
                      <option value="ENTERPRISE">ENTERPRISE</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="column is-4">
                <div class="field">
                  <label class="label is-small">Status Awal</label>
                  <div class="select is-small is-fullwidth">
                    <select v-model="form.status">
                      <option value="ACTIVE">ACTIVE</option>
                      <option value="TRIAL">TRIAL</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="column is-4">
                <div class="field">
                  <label class="label is-small">Kuota Karyawan</label>
                  <input
                    v-model.number="form.maxEmployees"
                    class="input is-small"
                    type="number"
                    min="1"
                    required
                  />
                </div>
              </div>
            </div>

            <hr class="my-3" />
            <p class="is-size-7 has-text-weight-bold has-text-info mb-3">
              2. AKUN ADMIN HR PERTAMA
            </p>

            <div class="columns is-variable is-2 mb-0">
              <div class="column is-6">
                <div class="field">
                  <label class="label is-small">Username Admin HR *</label>
                  <input
                    v-model="form.adminUsername"
                    class="input is-small"
                    type="text"
                    placeholder="hradmin.maju"
                    required
                  />
                </div>
              </div>
              <div class="column is-6">
                <div class="field">
                  <label class="label is-small">Email Admin HR *</label>
                  <input
                    v-model="form.adminEmail"
                    class="input is-small"
                    type="email"
                    placeholder="hr@maju.co.id"
                    required
                  />
                </div>
              </div>
            </div>

            <div class="field">
              <label class="label is-small">Password Awal (min. 8 karakter) *</label>
              <input
                v-model="form.adminPassword"
                class="input is-small"
                type="password"
                minlength="8"
                placeholder="Minimal 8 karakter"
                required
              />
            </div>
          </section>

          <footer class="modal-card-foot is-justify-content-flex-end">
            <button
              type="button"
              class="button is-small"
              @click="closeCreateModal"
            >
              Batal
            </button>
            <button
              type="submit"
              class="button is-small is-info has-text-weight-semibold"
              :class="{ 'is-loading': store.submitting }"
              :disabled="store.submitting"
            >
              Buat Perusahaan &amp; Seed Data Default
            </button>
          </footer>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import {
  CompanyStatus,
  SuperAdminCompanyDto,
  useSuperAdminCompanyStore,
} from '@/stores/superadmin/superadmin-company-store';

const store = useSuperAdminCompanyStore();

const showCreateModal = ref(false);
const modalError = ref('');
const feedbackMessage = ref('');
const feedbackType = ref<'success' | 'error'>('success');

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
  if (pct >= 90) return 'is-danger';
  if (pct >= 75) return 'is-warning';
  return 'is-info';
};

const statusTagClass = (status: CompanyStatus) => {
  if (status === 'ACTIVE') return 'is-success is-light';
  if (status === 'TRIAL') return 'is-warning is-light';
  return 'is-danger is-light';
};

onMounted(() => {
  loadCompanies();
});
</script>

<style scoped>
.summary-card {
  border-radius: 10px;
  padding: 1rem 1.25rem;
}
</style>
