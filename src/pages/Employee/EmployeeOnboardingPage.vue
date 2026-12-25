<template>
  <section class="space-y-5">
    <!-- Header -->
    <PageHeader
      title="Employee Onboarding Wizard"
      subtitle="Daftarkan karyawan baru lengkap dalam 1 alur: Data Personal, Employment/Kontrak, Penempatan, dan Payroll/Akun ESS."
    >
      <template #actions>
        <Button
          color="secondary"
          size="small"
          icon-left="fas fa-arrow-left"
          @click="router.push('/employee/list')"
        >
          Kembali ke Personal List
        </Button>
      </template>
    </PageHeader>

    <!-- Stepper -->
    <StepIndicator
      :steps="ONBOARDING_STEPS"
      :current-step="currentStep"
      :columns="4"
      clickable
      @select="goToStep"
    />

    <!-- Error banner -->
    <AlertBanner
      v-if="errorMessage"
      variant="danger"
      :message="errorMessage"
      dismissible
      @dismiss="errorMessage = ''"
    />

    <!-- Wizard Card -->
    <div class="rounded-2xl border border-border bg-surface p-6 shadow-card">
      <OnboardingPersonalStep v-show="currentStep === 1" v-model="form" />
      <OnboardingEmploymentStep v-show="currentStep === 2" v-model="form" />
      <OnboardingAssignmentStep v-show="currentStep === 3" v-model="form" />
      <OnboardingPayrollEssStep v-show="currentStep === 4" v-model="form" />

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
            v-if="currentStep < TOTAL_STEPS"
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
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import AlertBanner from '@/components/~global/AlertBanner.vue';
import Button from '@/components/~global/Button.vue';
import PageHeader from '@/components/~global/PageHeader.vue';
import StepIndicator from '@/components/~global/StepIndicator.vue';
import OnboardingAssignmentStep from '@/components/employee/onboarding/OnboardingAssignmentStep.vue';
import OnboardingEmploymentStep from '@/components/employee/onboarding/OnboardingEmploymentStep.vue';
import OnboardingPayrollEssStep from '@/components/employee/onboarding/OnboardingPayrollEssStep.vue';
import OnboardingPersonalStep from '@/components/employee/onboarding/OnboardingPersonalStep.vue';
import {
  MIN_ESS_PASSWORD_LENGTH,
  ONBOARDING_STEPS,
  buildOnboardingPayload,
  createInitialOnboardingForm,
  type OnboardingForm,
  type OnboardingResponse,
} from '@/components/employee/onboarding/onboarding';
import type { DefaultResponse } from '@/types/response';

const TOTAL_STEPS = ONBOARDING_STEPS.length;

const router = useRouter();
const { notify } = useNotify();

const currentStep = ref(1);
const submitting = ref(false);
const errorMessage = ref('');
const form = ref<OnboardingForm>(createInitialOnboardingForm());

const goToStep = (step: number) => {
  errorMessage.value = '';
  if (step > 1 && !form.value.name.trim()) {
    errorMessage.value = 'Full Name wajib diisi pada Langkah 1.';
    return;
  }
  currentStep.value = step;
};

const nextStep = () => {
  errorMessage.value = '';
  if (currentStep.value === 1 && !form.value.name.trim()) {
    errorMessage.value = 'Full Name wajib diisi terlebih dahulu.';
    return;
  }
  if (currentStep.value < TOTAL_STEPS) {
    currentStep.value++;
  }
};

const handleSubmit = async () => {
  errorMessage.value = '';
  if (!form.value.name.trim()) {
    errorMessage.value = 'Full Name wajib diisi.';
    currentStep.value = 1;
    return;
  }
  if (
    form.value.createUserAccount &&
    (!form.value.username.trim() ||
      form.value.password.length < MIN_ESS_PASSWORD_LENGTH)
  ) {
    errorMessage.value =
      'Username dan Password minimal 8 karakter wajib diisi jika membuat akun ESS.';
    return;
  }

  submitting.value = true;
  try {
    const payload = buildOnboardingPayload(form.value);
    const res = await api.post<
      typeof payload,
      DefaultResponse<OnboardingResponse>
    >('/api/hcadmin/employees/onboard', payload);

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
  } catch (err: unknown) {
    const message =
      err instanceof Error
        ? err.message
        : 'Gagal menyelesaikan onboarding karyawan.';
    errorMessage.value = message;
  } finally {
    submitting.value = false;
  }
};
</script>
