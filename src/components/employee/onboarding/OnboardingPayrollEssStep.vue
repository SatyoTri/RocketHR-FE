<template>
  <div class="space-y-5">
    <div>
      <h2 class="font-display text-base font-bold text-ink-primary">
        4. Rekening Payroll, Pajak &amp; Akun Login ESS (Opsional)
      </h2>
      <p class="text-xs text-ink-muted">
        Lengkapi data rekening bank/pajak serta centang opsi di bawah jika ingin langsung membuat akun login karyawan.
      </p>
    </div>

    <div class="columns is-multiline is-variable is-2">
      <SingleSelect
        label="Bank"
        v-model="form.bankId"
        url="/api/hcadmin/banks"
        label-key="name"
        value-key="id"
        placeholder="Pilih bank..."
        :searchable="true"
        column-class="is-4"
      />
      <CompactField
        label="Bank Account Number"
        v-model="form.bankAccount"
        placeholder="Nomor rekening"
        column-class="is-4"
      />
      <CompactField
        label="Account Holder Name"
        v-model="form.accountName"
        placeholder="Sesuai buku tabungan"
        column-class="is-4"
      />
      <Dropdown
        label="Tax Type"
        v-model="form.taxType"
        :options="TAX_TYPE_OPTIONS"
        column-class="is-4"
      />
      <Dropdown
        label="Tax Status (PTKP)"
        v-model="form.taxStatus"
        :options="TAX_STATUS_OPTIONS"
        column-class="is-4"
      />
      <div class="column is-4 flex items-center gap-4 pt-6">
        <label class="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-primary">
          <input type="checkbox" v-model="form.flagBpjsTk" class="accent-brand-primary" />
          BPJS TK
        </label>
        <label class="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-primary">
          <input type="checkbox" v-model="form.flagBpjsJp" class="accent-brand-primary" />
          BPJS JP
        </label>
        <label class="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-primary">
          <input type="checkbox" v-model="form.flagBpjsKesehatan" class="accent-brand-primary" />
          BPJS Kes
        </label>
      </div>
    </div>

    <div class="rounded-xl border border-border bg-canvas p-4">
      <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-ink-primary">
        <input type="checkbox" v-model="form.createUserAccount" class="h-4 w-4 accent-brand-primary" />
        Sekaligus buat akun login ESS (Role: Employee)
      </label>

      <div v-if="form.createUserAccount" class="columns is-multiline is-variable is-2 mt-2">
        <CompactField
          label="Username *"
          v-model="form.username"
          placeholder="dimas.aditya"
          column-class="is-6"
        />
        <CompactField
          label="Password Awal (min. 8 karakter) *"
          v-model="form.password"
          type="password"
          placeholder="Minimal 8 karakter"
          column-class="is-6"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import {
  TAX_STATUS_OPTIONS,
  TAX_TYPE_OPTIONS,
  type OnboardingForm,
} from './onboarding';

const form = defineModel<OnboardingForm>({ required: true });
</script>
