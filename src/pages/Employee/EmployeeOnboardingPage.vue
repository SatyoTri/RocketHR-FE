<template>
  <section class="space-y-5">
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="font-display text-2xl font-bold tracking-tight text-brand-primary">
          Employee Onboarding Wizard
        </h1>
        <p class="mt-0.5 text-xs text-ink-muted">
          Daftarkan karyawan baru lengkap dalam 1 alur: Data Personal, Employment/Kontrak, Penempatan, dan Payroll/Akun ESS.
        </p>
      </div>
      <Button
        color="secondary"
        size="small"
        icon-left="fas fa-arrow-left"
        @click="router.push('/employee/list')"
      >
        Kembali ke Personal List
      </Button>
    </div>

    <!-- Stepper -->
    <div class="rounded-2xl border border-border bg-surface p-4 shadow-card">
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <button
          v-for="s in steps"
          :key="s.num"
          type="button"
          class="flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all"
          :class="
            currentStep === s.num
              ? 'border-brand-primary bg-brand-soft/60 text-brand-primary'
              : currentStep > s.num
                ? 'border-semantic-success-border bg-semantic-success-soft/50 text-semantic-success-ink'
                : 'border-border bg-canvas text-ink-muted hover:border-border-strong'
          "
          @click="goToStep(s.num)"
        >
          <span
            class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
            :class="
              currentStep === s.num
                ? 'bg-brand-primary text-white'
                : currentStep > s.num
                  ? 'bg-semantic-success text-white'
                  : 'bg-surface-subtle text-ink-muted'
            "
          >
            <i v-if="currentStep > s.num" class="fas fa-check text-[10px]"></i>
            <span v-else>{{ s.num }}</span>
          </span>
          <div class="min-w-0">
            <p class="truncate text-xs font-bold">{{ s.title }}</p>
            <p class="truncate text-[10px] opacity-80">{{ s.subtitle }}</p>
          </div>
        </button>
      </div>
    </div>

    <!-- Error banner -->
    <div
      v-if="errorMessage"
      class="flex items-start justify-between gap-3 rounded-xl border border-semantic-danger-border bg-semantic-danger-soft px-4 py-3 text-xs font-medium text-semantic-danger-ink"
    >
      <div class="flex items-center gap-2">
        <i class="fas fa-exclamation-circle"></i>
        <span>{{ errorMessage }}</span>
      </div>
      <button type="button" class="cursor-pointer opacity-70 hover:opacity-100" @click="errorMessage = ''">
        <i class="fas fa-times"></i>
      </button>
    </div>

    <!-- Wizard Card -->
    <div class="rounded-2xl border border-border bg-surface p-6 shadow-card">
      <!-- STEP 1: PERSONAL INFO -->
      <div v-show="currentStep === 1" class="space-y-4">
        <h2 class="font-display text-base font-bold text-ink-primary">
          1. Informasi Personal Karyawan
        </h2>
        <div class="columns is-multiline is-variable is-2">
          <CompactField
            label="Full Name *"
            v-model="form.name"
            placeholder="Contoh: Dimas Aditya Nugroho"
            column-class="is-6"
          />
          <Dropdown
            label="Gender"
            v-model="form.gender"
            :options="genderOptions"
            column-class="is-3"
          />
          <Dropdown
            label="Marital Status"
            v-model="form.maritalStatus"
            :options="maritalOptions"
            column-class="is-3"
          />
          <CompactField
            label="Birth Place"
            v-model="form.birthPlace"
            placeholder="Jakarta"
            column-class="is-4"
          />
          <DatePicker
            label="Birth Date"
            v-model="form.birthDate"
            column-class="is-4"
          />
          <Dropdown
            label="Religion"
            v-model="form.religion"
            :options="religionOptions"
            column-class="is-4"
          />
          <CompactField
            label="Mobile Phone"
            v-model="form.mobilePhone"
            placeholder="081234567890"
            column-class="is-4"
          />
          <CompactField
            label="Personal Email"
            v-model="form.email"
            placeholder="nama@gmail.com"
            column-class="is-4"
          />
          <CompactField
            label="Office Email"
            v-model="form.officeMail"
            placeholder="nama@perusahaan.co.id"
            column-class="is-4"
          />
          <CompactField
            label="No. NIK (KTP)"
            v-model="form.ktpNo"
            placeholder="16 digit NIK"
            column-class="is-4"
          />
          <CompactField
            label="No. KK"
            v-model="form.familyCardNo"
            placeholder="16 digit No. KK"
            column-class="is-4"
          />
          <CompactField
            label="NPWP"
            v-model="form.npwp"
            placeholder="15-16 digit NPWP"
            column-class="is-4"
          />
        </div>
      </div>

      <!-- STEP 2: EMPLOYMENT & CONTRACT -->
      <div v-show="currentStep === 2" class="space-y-4">
        <h2 class="font-display text-base font-bold text-ink-primary">
          2. Employment &amp; Status Kontrak
        </h2>
        <div class="columns is-multiline is-variable is-2">
          <CompactField
            label="Employee No (NIP)"
            v-model="form.employeeNo"
            placeholder="Kosongkan untuk auto-generate (EMP-000001)"
            column-class="is-4"
          />
          <SingleSelect
            label="Company (Legal Entity)"
            v-model="form.legalEntityId"
            url="/api/hcadmin/companies"
            label-key="name"
            value-key="id"
            placeholder="Pilih perusahaan..."
            :searchable="true"
            column-class="is-4"
          />
          <Dropdown
            label="Employee Status"
            v-model="form.employeeStatus"
            :options="employeeStatusOptions"
            column-class="is-4"
          />
          <DatePicker
            label="Hire / Effective Date *"
            v-model="form.effectiveDate"
            column-class="is-4"
          />
          <DatePicker
            label="Start Date Contract"
            v-model="form.startDateContract"
            column-class="is-4"
          />
          <DatePicker
            label="End Date Contract"
            v-model="form.endDateContract"
            column-class="is-4"
          />
          <DatePicker
            label="End Date Probation"
            v-model="form.endDateProbationDate"
            column-class="is-4"
          />
          <CompactField
            label="Letter No (SK / PKWT)"
            v-model="form.letterNo"
            placeholder="SK-HR/2026/001"
            column-class="is-4"
          />
          <CompactField
            label="Remark"
            v-model="form.remark"
            placeholder="Catatan onboarding..."
            column-class="is-4"
          />
        </div>
      </div>

      <!-- STEP 3: ASSIGNMENT -->
      <div v-show="currentStep === 3" class="space-y-4">
        <div>
          <h2 class="font-display text-base font-bold text-ink-primary">
            3. Penempatan &amp; Assignment (Opsional)
          </h2>
          <p class="text-xs text-ink-muted">
            Jika diisi, sistem otomatis membuat Assignment aktif (ASG-...) dan menandai Position sebagai terpakai.
          </p>
        </div>
        <div class="columns is-multiline is-variable is-2">
          <SingleSelect
            label="Position"
            v-model="form.positionId"
            url="/api/hcadmin/positions"
            label-key="name"
            value-key="id"
            placeholder="Pilih posisi..."
            :searchable="true"
            column-class="is-6"
          />
          <SingleSelect
            label="Grade"
            v-model="form.gradeId"
            url="/api/hcadmin/grades"
            label-key="name"
            value-key="id"
            placeholder="Pilih grade..."
            :searchable="true"
            column-class="is-6"
          />
          <SingleSelect
            label="Work Location"
            v-model="form.locationId"
            url="/api/hcadmin/work-locations"
            label-key="name"
            value-key="id"
            placeholder="Pilih lokasi kerja..."
            :searchable="true"
            column-class="is-6"
          />
          <SingleSelect
            label="Attendance Group"
            v-model="form.attendanceGroupId"
            url="/api/hcadmin/attendance-groups"
            label-key="name"
            value-key="id"
            placeholder="Pilih shift / attendance group..."
            :searchable="true"
            column-class="is-6"
          />
          <SingleSelect
            label="Payroll Period"
            v-model="form.payrollPeriodId"
            url="/api/hcadmin/payroll-periods"
            label-key="name"
            value-key="id"
            placeholder="Pilih payroll period..."
            :searchable="true"
            column-class="is-6"
          />
          <SingleSelect
            label="Direct Supervisor (Employment)"
            v-model="form.directSupervisorId"
            url="/api/hcadmin/employments"
            label-key="name"
            value-key="id"
            placeholder="Pilih atasan langsung..."
            :searchable="true"
            column-class="is-6"
          />
        </div>
      </div>

      <!-- STEP 4: PAYROLL, BANK & ESS ACCOUNT -->
      <div v-show="currentStep === 4" class="space-y-5">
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
            :options="taxTypeOptions"
            column-class="is-4"
          />
          <Dropdown
            label="Tax Status (PTKP)"
            v-model="form.taxStatus"
            :options="taxStatusOptions"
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

      <!-- Footer Navigation -->
      <div class="mt-6 flex items-center justify-between border-t border-border pt-4">
        <Button
          color="secondary"
          size="small"
          :disabled="currentStep === 1 || submitting"
          @click="currentStep--"
        >
          Sebelumnya
        </Button>

        <div class="flex items-center gap-2">
          <Button
            v-if="currentStep < 4"
            color="primary"
            size="small"
            icon-right="fas fa-arrow-right"
            @click="nextStep"
          >
            Lanjut
          </Button>
          <Button
            v-else
            color="primary"
            size="small"
            icon-left="fas fa-check"
            :loading="submitting"
            @click="handleSubmit"
          >
            Selesaikan Onboarding
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import Button from '@/components/~global/Button.vue';
import CompactField from '@/components/~global/CompactField.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import type { DefaultResponse } from '@/types/response';

const router = useRouter();
const { notify } = useNotify();

const currentStep = ref(1);
const submitting = ref(false);
const errorMessage = ref('');

const steps = [
  { num: 1, title: 'Personal Info', subtitle: 'Identitas & kontak' },
  { num: 2, title: 'Employment', subtitle: 'NIP, status & kontrak' },
  { num: 3, title: 'Assignment', subtitle: 'Posisi, grade & lokasi' },
  { num: 4, title: 'Payroll & ESS', subtitle: 'Bank, pajak & akun' },
];

const genderOptions = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
];

const maritalOptions = [
  { value: 'Unmarried', label: 'Single / Unmarried' },
  { value: 'Married', label: 'Married' },
  { value: 'Divorced', label: 'Divorced' },
];

const religionOptions = [
  { value: 'Islam', label: 'Islam' },
  { value: 'Kristen', label: 'Kristen' },
  { value: 'Katolik', label: 'Katolik' },
  { value: 'Hindu', label: 'Hindu' },
  { value: 'Buddha', label: 'Buddha' },
  { value: 'Konghucu', label: 'Konghucu' },
];

const employeeStatusOptions = [
  { value: 'Permanent', label: 'Permanent (PKWTT)' },
  { value: 'Contract 1', label: 'Contract 1 (PKWT)' },
  { value: 'Contract 2', label: 'Contract 2 (PKWT)' },
  { value: 'Probation', label: 'Probation' },
  { value: 'Internship', label: 'Internship' },
];

const taxTypeOptions = [
  { value: 'Local', label: 'Local' },
  { value: 'Expatriate', label: 'Expatriate' },
];

const taxStatusOptions = [
  { value: 'TK0', label: 'TK/0' },
  { value: 'TK1', label: 'TK/1' },
  { value: 'K0', label: 'K/0' },
  { value: 'K1', label: 'K/1' },
  { value: 'K2', label: 'K/2' },
  { value: 'K3', label: 'K/3' },
];

const todayIso = new Date().toISOString().slice(0, 10);

const form = reactive({
  name: '',
  gender: 'Male',
  birthPlace: '',
  birthDate: '' as string | undefined,
  religion: 'Islam',
  maritalStatus: 'Unmarried',
  mobilePhone: '',
  email: '',
  officeMail: '',
  ktpNo: '',
  familyCardNo: '',
  npwp: '',
  hireDate: todayIso,

  employeeNo: '',
  legalEntityId: '' as string | null,
  employeeStatus: 'Permanent',
  effectiveDate: todayIso,
  startDateContract: '' as string | undefined,
  endDateContract: '' as string | undefined,
  endDateProbationDate: '' as string | undefined,
  letterNo: '',
  remark: '',

  positionId: '' as string | null,
  gradeId: '' as string | null,
  locationId: '' as string | null,
  attendanceGroupId: '' as string | null,
  payrollPeriodId: '' as string | null,
  directSupervisorId: '' as string | null,
  actionType: 'Hire',

  bankId: '' as string | null,
  bankAccount: '',
  accountName: '',
  bankTransferType: 'Transfer',
  taxType: 'Local',
  taxStatus: 'TK0',
  flagBpjsTk: true,
  flagBpjsJp: true,
  flagBpjsKesehatan: true,

  createUserAccount: false,
  username: '',
  password: '',
});

const goToStep = (step: number) => {
  errorMessage.value = '';
  if (step > 1 && !form.name.trim()) {
    errorMessage.value = 'Full Name wajib diisi pada Langkah 1.';
    return;
  }
  currentStep.value = step;
};

const nextStep = () => {
  errorMessage.value = '';
  if (currentStep.value === 1 && !form.name.trim()) {
    errorMessage.value = 'Full Name wajib diisi terlebih dahulu.';
    return;
  }
  if (currentStep.value < 4) {
    currentStep.value++;
  }
};

const handleSubmit = async () => {
  errorMessage.value = '';
  if (!form.name.trim()) {
    errorMessage.value = 'Full Name wajib diisi.';
    currentStep.value = 1;
    return;
  }
  if (form.createUserAccount && (!form.username.trim() || form.password.length < 8)) {
    errorMessage.value = 'Username dan Password minimal 8 karakter wajib diisi jika membuat akun ESS.';
    return;
  }

  submitting.value = true;
  try {
    const payload = {
      ...form,
      hireDate: form.effectiveDate || form.hireDate || undefined,
      birthDate: form.birthDate || undefined,
      startDateContract: form.startDateContract || undefined,
      endDateContract: form.endDateContract || undefined,
      endDateProbationDate: form.endDateProbationDate || undefined,
      legalEntityId: form.legalEntityId || undefined,
      positionId: form.positionId || undefined,
      gradeId: form.gradeId || undefined,
      locationId: form.locationId || undefined,
      attendanceGroupId: form.attendanceGroupId || undefined,
      payrollPeriodId: form.payrollPeriodId || undefined,
      directSupervisorId: form.directSupervisorId || undefined,
      bankId: form.bankId || undefined,
    };

    const res = await api.post<any, DefaultResponse<any>>(
      '/api/hcadmin/employees/onboard',
      payload
    );

    const created = res?.data;
    notify({
      type: 'success',
      message: `Onboarding "${created?.employeeName}" berhasil (${created?.employeeNo}${created?.assignmentNo ? ' • ' + created.assignmentNo : ''})!`,
    });

    if (created?.employeeId) {
      router.push(`/employee/${created.employeeId}`);
    } else {
      router.push('/employee/list');
    }
  } catch (err: any) {
    errorMessage.value = err?.message || 'Gagal menyelesaikan onboarding karyawan.';
  } finally {
    submitting.value = false;
  }
};
</script>
