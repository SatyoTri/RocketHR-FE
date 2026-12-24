<template>
  <section class="space-y-5">
    <!-- Page Header -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="font-display text-2xl font-bold tracking-tight text-brand-primary">
          Manajemen Data Scope
        </h1>
        <p class="mt-0.5 text-xs text-ink-muted">
          Atur batasan baris data karyawan (Row-Level Security) yang boleh diakses oleh setiap user (ALL, ORG_SUBTREE, LOCATION, DIRECT_REPORTS, SELF).
        </p>
      </div>
    </div>

    <!-- Feedback Alert -->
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

    <!-- User Selector Card -->
    <div class="rounded-2xl border border-border bg-surface p-5 shadow-card">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="w-full sm:max-w-md">
          <SingleSelect
            label="Pilih User"
            v-model="selectedUserId"
            url="/api/hcadmin/users"
            label-key="username"
            value-key="id"
            placeholder="Ketik untuk mencari username..."
            :searchable="true"
          />
        </div>

        <Button
          color="info"
          size="small"
          icon-left="fas fa-plus"
          permission="security:data-scope:manage"
          :disabled="!selectedUserId"
          @click="openAddModal"
        >
          Tambah Data Scope
        </Button>
      </div>
    </div>

    <!-- Scope Table Card -->
    <div class="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <div
        v-if="!selectedUserId"
        class="flex flex-col items-center justify-center gap-2 py-14 text-center text-ink-muted"
      >
        <i class="fas fa-user-shield text-2xl text-ink-subtle"></i>
        <p class="text-xs font-medium">
          Silakan pilih user terlebih dahulu untuk melihat dan mengelola Data Scope.
        </p>
      </div>

      <div
        v-else-if="store.loading"
        class="flex flex-col items-center justify-center gap-2 py-14 text-ink-muted"
      >
        <i class="fas fa-circle-notch fa-spin text-2xl text-brand-primary"></i>
        <span class="text-xs font-medium">Memuat data scope...</span>
      </div>

      <EmptyState
        v-else-if="store.scopes.length === 0"
        title="Belum Ada Data Scope Eksplisit"
        description="Default sistem: HR Admin = ALL (dalam tenant), user non-admin = SELF."
      />

      <div v-else class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface-subtle">
              <th class="px-5 py-3.5 text-xs font-bold text-ink-primary">Modul</th>
              <th class="px-4 py-3.5 text-xs font-bold text-ink-primary">Tipe Scope</th>
              <th class="px-4 py-3.5 text-xs font-bold text-ink-primary">Target ID (Org / Lokasi)</th>
              <th class="px-5 py-3.5 text-right text-xs font-bold text-ink-primary">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr
              v-for="scope in store.scopes"
              :key="scope.id"
              class="transition-colors hover:bg-canvas/70"
            >
              <td class="px-5 py-3.5">
                <span class="inline-flex rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand-action">
                  {{ scope.module }}
                </span>
              </td>
              <td class="px-4 py-3.5">
                <span
                  class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  :class="scopeBadgeClass(scope.scopeType)"
                >
                  {{ scope.scopeType }}
                </span>
              </td>
              <td class="px-4 py-3.5">
                <code
                  v-if="scope.targetId"
                  class="rounded bg-surface-subtle px-2 py-0.5 text-xs font-medium text-ink-primary"
                >
                  {{ scope.targetId }}
                </code>
                <span v-else class="text-ink-subtle">-</span>
              </td>
              <td class="px-5 py-3.5 text-right">
                <Button
                  color="danger"
                  light
                  size="small"
                  icon-left="fas fa-trash-can"
                  permission="security:data-scope:manage"
                  :disabled="store.submitting"
                  @click="handleDelete(scope.id)"
                >
                  Hapus
                </Button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Add Scope -->
    <Teleport to="body">
      <div
        v-if="showAddModal"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-primary/35 p-4 backdrop-blur-xs"
        @click.self="showAddModal = false"
      >
        <div
          class="flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-modal"
        >
          <header class="flex items-center justify-between border-b border-border px-6 py-4">
            <h2 class="font-display text-base font-bold text-brand-primary">
              Tambah Data Scope Baru
            </h2>
            <button
              type="button"
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
              @click="showAddModal = false"
            >
              <i class="fas fa-times text-sm"></i>
            </button>
          </header>

          <form @submit.prevent="handleCreate">
            <section class="space-y-4 px-6 py-5">
              <div
                v-if="modalError"
                class="flex items-start gap-2 rounded-xl border border-semantic-danger-border bg-semantic-danger-soft px-3.5 py-2.5 text-xs font-medium text-semantic-danger-ink"
              >
                <i class="fas fa-exclamation-circle mt-0.5 shrink-0"></i>
                <span>{{ modalError }}</span>
              </div>

              <Dropdown
                label="Modul"
                v-model="form.module"
                :options="moduleOptions"
              />

              <Dropdown
                label="Tipe Scope"
                v-model="form.scopeType"
                :options="scopeTypeOptions"
              />

              <SingleSelect
                v-if="form.scopeType === 'ORG_SUBTREE'"
                label="Target Organisasi *"
                v-model="form.targetId"
                url="/api/hcadmin/organizations"
                label-key="name"
                value-key="id"
                placeholder="Pilih organisasi..."
                :searchable="true"
              />

              <SingleSelect
                v-if="form.scopeType === 'LOCATION'"
                label="Target Lokasi Kerja *"
                v-model="form.targetId"
                url="/api/hcadmin/work-locations"
                label-key="name"
                value-key="id"
                placeholder="Pilih lokasi kerja..."
                :searchable="true"
              />
            </section>

            <footer class="flex items-center justify-end gap-2 border-t border-border bg-canvas px-6 py-3.5">
              <Button color="secondary" size="small" @click="showAddModal = false">
                Batal
              </Button>
              <Button
                type="submit"
                color="primary"
                size="small"
                :loading="store.submitting"
              >
                Simpan Scope
              </Button>
            </footer>
          </form>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import Button from '@/components/~global/Button.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import EmptyState from '@/components/~global/error/EmptyState.vue';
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

const moduleOptions = [
  { value: 'ALL', label: 'ALL (Semua Modul)' },
  { value: 'EMPLOYEE', label: 'EMPLOYEE' },
  { value: 'EMPLOYMENT', label: 'EMPLOYMENT' },
  { value: 'PAYROLL', label: 'PAYROLL' },
];

const scopeTypeOptions = [
  { value: 'ALL', label: 'ALL — Semua karyawan dalam perusahaan' },
  { value: 'ORG_SUBTREE', label: 'ORG_SUBTREE — Organisasi & seluruh sub-unit' },
  { value: 'LOCATION', label: 'LOCATION — Lokasi kerja tertentu' },
  { value: 'DIRECT_REPORTS', label: 'DIRECT_REPORTS — Bawahan langsung' },
  { value: 'SELF', label: 'SELF — Hanya data diri sendiri' },
];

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
      return 'bg-brand-soft text-brand-action';
    case 'ORG_SUBTREE':
      return 'bg-[#E0F2FE] text-[#0284C7]';
    case 'LOCATION':
      return 'bg-semantic-warning-soft text-semantic-warning-ink';
    case 'DIRECT_REPORTS':
      return 'bg-semantic-success-soft text-semantic-success-ink';
    default:
      return 'bg-surface-subtle text-ink-secondary';
  }
};
</script>
