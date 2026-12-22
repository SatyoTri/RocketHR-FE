<template>
  <div class="data-scope-page p-4">
    <div
      class="is-flex is-justify-content-space-between is-align-items-center is-flex-wrap-wrap mb-4"
    >
      <div>
        <h1 class="title is-5 mb-1 has-text-weight-bold">
          Manajemen Data Scope (Row-Level Security — Lapisan 3)
        </h1>
        <p class="subtitle is-7 has-text-grey mb-0">
          Atur batasan baris data karyawan yang boleh diakses oleh setiap user
          (ALL, ORG_SUBTREE, LOCATION, DIRECT_REPORTS, SELF).
        </p>
      </div>
    </div>

    <div
      v-if="feedbackMessage"
      class="notification is-light is-size-7 mb-4"
      :class="feedbackType === 'error' ? 'is-danger' : 'is-success'"
    >
      <button class="delete" @click="feedbackMessage = ''"></button>
      {{ feedbackMessage }}
    </div>

    <!-- User Selector -->
    <div class="box p-4 mb-4">
      <div class="columns is-vcentered is-variable is-3">
        <div class="column is-6">
          <SingleSelect
            label="Pilih User"
            v-model="selectedUserId"
            url="/api/hcadmin/users"
            label-key="username"
            value-key="id"
            placeholder="Ketik untuk mencari username..."
            column-class="is-12"
            :searchable="true"
          />
        </div>
        <div class="column is-6 has-text-right">
          <button
            v-permission="'security:data-scope:manage'"
            class="button is-info is-small has-text-weight-semibold mt-4"
            :disabled="!selectedUserId"
            @click="openAddModal"
          >
            <span class="icon is-small"><i class="fas fa-plus"></i></span>
            <span>Tambah Data Scope</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Scope Table -->
    <div class="box p-4">
      <div v-if="!selectedUserId" class="has-text-centered py-5 has-text-grey is-size-7">
        Silakan pilih user terlebih dahulu untuk melihat dan mengelola Data Scope.
      </div>

      <div v-else-if="store.loading" class="has-text-centered py-5">
        <span class="icon has-text-info"><i class="fas fa-spinner fa-spin"></i></span>
        <span class="ml-2 is-size-7 has-text-grey">Memuat data scope...</span>
      </div>

      <div v-else-if="store.scopes.length === 0" class="has-text-centered py-5">
        <p class="has-text-grey is-size-7 mb-1">
          Belum ada Data Scope eksplisit untuk user ini.
        </p>
        <p class="is-size-7 has-text-grey-light">
          Default sistem: HR Admin = ALL (dalam tenant), user non-admin = SELF.
        </p>
      </div>

      <div v-else class="table-container">
        <table class="table is-fullwidth is-striped is-hoverable is-vcentered is-size-7">
          <thead>
            <tr>
              <th>Modul</th>
              <th>Tipe Scope</th>
              <th>Target ID (Org / Lokasi)</th>
              <th class="has-text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="scope in store.scopes" :key="scope.id">
              <td>
                <span class="tag is-info is-light has-text-weight-semibold">
                  {{ scope.module }}
                </span>
              </td>
              <td>
                <span class="tag is-light has-text-weight-semibold" :class="scopeBadgeClass(scope.scopeType)">
                  {{ scope.scopeType }}
                </span>
              </td>
              <td>
                <code v-if="scope.targetId">{{ scope.targetId }}</code>
                <span v-else class="has-text-grey-light">-</span>
              </td>
              <td class="has-text-right">
                <button
                  v-permission="'security:data-scope:manage'"
                  class="button is-small is-danger is-light"
                  :disabled="store.submitting"
                  @click="handleDelete(scope.id)"
                >
                  Hapus
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Add Scope -->
    <div class="modal" :class="{ 'is-active': showAddModal }">
      <div class="modal-background" @click="showAddModal = false"></div>
      <div class="modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title is-size-6 has-text-weight-bold">
            Tambah Data Scope Baru
          </p>
          <button class="delete" @click="showAddModal = false"></button>
        </header>

        <form @submit.prevent="handleCreate">
          <section class="modal-card-body">
            <div v-if="modalError" class="notification is-danger is-light is-size-7 p-2 mb-3">
              {{ modalError }}
            </div>

            <div class="field">
              <label class="label is-small">Modul</label>
              <div class="select is-small is-fullwidth">
                <select v-model="form.module">
                  <option value="ALL">ALL (Semua Modul)</option>
                  <option value="EMPLOYEE">EMPLOYEE</option>
                  <option value="EMPLOYMENT">EMPLOYMENT</option>
                  <option value="PAYROLL">PAYROLL</option>
                </select>
              </div>
            </div>

            <div class="field">
              <label class="label is-small">Tipe Scope *</label>
              <div class="select is-small is-fullwidth">
                <select v-model="form.scopeType">
                  <option value="ALL">ALL — Semua karyawan dalam perusahaan</option>
                  <option value="ORG_SUBTREE">ORG_SUBTREE — Organisasi &amp; seluruh sub-unit</option>
                  <option value="LOCATION">LOCATION — Lokasi kerja tertentu</option>
                  <option value="DIRECT_REPORTS">DIRECT_REPORTS — Bawahan langsung</option>
                  <option value="SELF">SELF — Hanya data diri sendiri</option>
                </select>
              </div>
            </div>

            <div v-if="form.scopeType === 'ORG_SUBTREE'" class="field">
              <SingleSelect
                label="Target Organisasi *"
                v-model="form.targetId"
                url="/api/hcadmin/organizations"
                label-key="name"
                value-key="id"
                placeholder="Pilih organisasi..."
                column-class="is-12"
                :searchable="true"
              />
            </div>

            <div v-if="form.scopeType === 'LOCATION'" class="field">
              <SingleSelect
                label="Target Lokasi Kerja *"
                v-model="form.targetId"
                url="/api/hcadmin/work-locations"
                label-key="name"
                value-key="id"
                placeholder="Pilih lokasi kerja..."
                column-class="is-12"
                :searchable="true"
              />
            </div>
          </section>

          <footer class="modal-card-foot is-justify-content-flex-end">
            <button type="button" class="button is-small" @click="showAddModal = false">
              Batal
            </button>
            <button
              type="submit"
              class="button is-small is-info has-text-weight-semibold"
              :class="{ 'is-loading': store.submitting }"
              :disabled="store.submitting"
            >
              Simpan Scope
            </button>
          </footer>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import {
  DataScopeType,
  useDataScopeStore,
} from '@/stores/datascope/data-scope-store';

const store = useDataScopeStore();

const selectedUserId = ref('');
const showAddModal = ref(false);
const modalError = ref('');
const feedbackMessage = ref('');
const feedbackType = ref<'success' | 'error'>('success');

const form = reactive({
  module: 'ALL',
  scopeType: 'SELF' as DataScopeType,
  targetId: '',
});

watch(selectedUserId, async (newUserId) => {
  feedbackMessage.value = '';
  if (newUserId) {
    try {
      await store.fetchByUserId(newUserId);
    } catch (error: any) {
      feedbackType.value = 'error';
      feedbackMessage.value = error?.message || 'Gagal memuat data scope user.';
    }
  } else {
    store.scopes = [];
  }
});

watch(
  () => form.scopeType,
  () => {
    form.targetId = '';
  }
);

const openAddModal = () => {
  modalError.value = '';
  form.module = 'ALL';
  form.scopeType = 'SELF';
  form.targetId = '';
  showAddModal.value = true;
};

const handleCreate = async () => {
  modalError.value = '';
  if (
    (form.scopeType === 'ORG_SUBTREE' || form.scopeType === 'LOCATION') &&
    !form.targetId
  ) {
    modalError.value = 'Target Organisasi/Lokasi wajib dipilih untuk tipe scope ini.';
    return;
  }

  try {
    await store.createScope({
      userId: selectedUserId.value,
      module: form.module,
      scopeType: form.scopeType,
      targetId: form.targetId || null,
    });
    showAddModal.value = false;
    feedbackType.value = 'success';
    feedbackMessage.value = 'Data scope berhasil ditambahkan.';
  } catch (error: any) {
    modalError.value = error?.message || 'Gagal menambahkan data scope.';
  }
};

const handleDelete = async (id: string) => {
  try {
    await store.deleteScope(id);
    feedbackType.value = 'success';
    feedbackMessage.value = 'Data scope berhasil dihapus.';
  } catch (error: any) {
    feedbackType.value = 'error';
    feedbackMessage.value = error?.message || 'Gagal menghapus data scope.';
  }
};

const scopeBadgeClass = (type: DataScopeType) => {
  switch (type) {
    case 'ALL':
      return 'is-primary';
    case 'ORG_SUBTREE':
      return 'is-link';
    case 'LOCATION':
      return 'is-warning';
    case 'DIRECT_REPORTS':
      return 'is-info';
    default:
      return 'is-dark';
  }
};
</script>
