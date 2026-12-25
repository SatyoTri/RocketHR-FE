<template>
  <BaseModal
    :open="open && Boolean(row)"
    :title="`Perbaiki Baris #${row?.rowNumber ?? ''}`"
    size="xl"
    scrollable
    @update:open="open = $event"
  >
    <template v-if="row?.errorMessage" #subtitle>
      <p class="text-[11px] text-semantic-danger-ink">
        {{ row.errorMessage }}
      </p>
    </template>

    <form
      v-if="row"
      id="bulk-edit-row-form"
      class="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-2"
      @submit.prevent="$emit('save')"
    >
      <div>
        <label class="mb-1 block text-[11px] font-semibold text-ink-muted">
          Full Name *
        </label>
        <input
          v-model="row.fullName"
          type="text"
          required
          class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs"
        />
      </div>
      <div>
        <label class="mb-1 block text-[11px] font-semibold text-ink-muted">
          Employee No (NIP)
        </label>
        <input
          v-model="row.employeeNo"
          type="text"
          class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs"
        />
      </div>
      <div>
        <label class="mb-1 block text-[11px] font-semibold text-ink-muted">
          Company Code
        </label>
        <input
          v-model="row.companyCode"
          type="text"
          class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs"
        />
      </div>
      <div>
        <label class="mb-1 block text-[11px] font-semibold text-ink-muted">
          Hire Date (YYYY-MM-DD)
        </label>
        <input
          v-model="row.hireDate"
          type="text"
          class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs"
        />
      </div>
      <div>
        <label class="mb-1 block text-[11px] font-semibold text-ink-muted">
          Position Code
        </label>
        <input
          v-model="row.positionCode"
          type="text"
          class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs"
        />
      </div>
      <div>
        <label class="mb-1 block text-[11px] font-semibold text-ink-muted">
          Grade Name
        </label>
        <input
          v-model="row.gradeName"
          type="text"
          class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs"
        />
      </div>
      <div>
        <label class="mb-1 block text-[11px] font-semibold text-ink-muted">
          Work Location Code
        </label>
        <input
          v-model="row.workLocationCode"
          type="text"
          class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs"
        />
      </div>
      <div>
        <label class="mb-1 block text-[11px] font-semibold text-ink-muted">
          Bank Code
        </label>
        <input
          v-model="row.bankCode"
          type="text"
          class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs"
        />
      </div>
      <div>
        <label class="mb-1 block text-[11px] font-semibold text-ink-muted">
          ESS Username
        </label>
        <input
          v-model="row.essUsername"
          type="text"
          class="h-9 w-full rounded-lg border border-border bg-surface px-3 text-xs"
        />
      </div>
      <div class="flex items-center pt-4">
        <label
          class="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink-primary"
        >
          <input
            v-model="row.createEssAccount"
            type="checkbox"
            class="accent-brand-primary"
          />
          Buat Akun ESS
        </label>
      </div>
    </form>

    <template #footer>
      <Button color="secondary" size="small" @click="open = false">
        Batal
      </Button>
      <Button
        type="submit"
        form="bulk-edit-row-form"
        color="primary"
        size="small"
        :loading="saving"
      >
        Simpan &amp; Validasi Ulang
      </Button>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import BaseModal from '@/components/~global/BaseModal.vue';
import Button from '@/components/~global/Button.vue';
import type { BulkRow } from './bulk-onboarding';

defineProps<{
  saving: boolean;
}>();

defineEmits<{
  (e: 'save'): void;
}>();

const open = defineModel<boolean>('open', { required: true });
const row = defineModel<BulkRow | null>('row', { required: true });
</script>
