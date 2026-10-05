<template>
  <div>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton />
        <div>
          <h1 class="title is-4 mb-1">{{ pageTitle }}</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="is-flex" style="gap: 5px">
          <Button
            v-if="!isCreateMode"
            color="secondary"
            size="small"
            icon-left="fas fa-edit"
            @click="toggleEditMode"
            permission="settings.setting.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="info"
            size="small"
            icon-left="fas fa-save"
            :loading="saving"
            type="submit"
            form="setting-form"
            :permission="
              isCreateMode ? 'settings.setting.create' : 'settings.setting.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            icon-left="fas fa-copy"
            @click="handleClone"
            permission="settings.setting.clone"
          >
            Clone
          </Button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">
        Loading data...
      </button>
    </div>

    <div v-else>
      <HASettingForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        @submit="handleSave"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

import type { DefaultResponse } from '@/types/response';
import type { HASettingDTO } from '@/components/setting/setting';
import HASettingForm from '@/components/setting/SettingForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'setting-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'setting-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Setting';
  return isEditMode.value ? 'Edit Setting' : 'Setting Detail';
});

const createEmptyForm = (): HASettingDTO => ({
  id: undefined,
  name: undefined,
  owner: undefined,
  recordType: undefined,
  extId: undefined,

  picHoPaStaffSection: undefined,
  picHoPaStaffSectionPosition: undefined,

  picHoPaSpvSection: undefined,
  picHoPaSpvSectionPosition: undefined,

  picHoPaDeptHead: undefined,
  picHoPaDeptHeadPosition: undefined,

  picHoPaDivHead: undefined,
  picHoPaDivHeadPosition: undefined,

  picHoPkwttMt: undefined,
  picHoPkwttMtPosition: undefined,

  picPppMt: undefined,
  picPppMtPosition: undefined,

  picBoPaStaff: undefined,
  picBoPaStaffJobTitle: undefined,

  picBoPaStaffCaptive: undefined,
  picBoPaStaffCaptiveJobTitle: undefined,

  picBoPaSectionHead: undefined,
  picBoPaSectionHeadJobTitle: undefined,

  picBoPaBm: undefined,
  picBoPaBmPosition: undefined,

  picSkStaffSection: undefined,
  picSkStaffSectionPosition: undefined,

  picSkDeptHead: undefined,
  picSkDeptHeadPosition: undefined,

  picSkDivHead: undefined,
  picSkDivHeadPosition: undefined,

  picSkStaffSection2: undefined,
  picSkStaffSection2Position: undefined,

  picSkDeptHead2: undefined,
  picSkDeptHead2Position: undefined,

  picSkDivHead2: undefined,
  picSkDivHead2Position: undefined,

  picSuratPeringatanIii: undefined,
  picSuratPeringatanIiiPosition: undefined,

  picSuratPengajuan: undefined,
  picSuratPengajuanPosition: undefined,

  picSuratResign: undefined,
  picSuratResignPosition: undefined,

  picSuratPengangkatanKaryawan: undefined,
  picSuratPengangkatanKaryawanPosition: undefined,

  picSuratPengangkatanKaryawan2: undefined,
  picSuratPengangkatanKaryawan2Position: undefined,

  picSuratPromosiGrade2: undefined,
  picSuratPromosiGrade2Position: undefined,

  picSuratRangkapPegawai: undefined,
  picSuratRangkapPegawaiPosition: undefined,

  picSuratRangkapPegawai2: undefined,
  picSuratRangkapPegawai2Position: undefined,

  textMengingatSk1: undefined,
  textMengingatSk2: undefined,
  textMengingatSk3: undefined,
  textMengingatSk4: undefined,
  textMengingatSk5: undefined,
  textMengingatSkPromosiGolongan1: undefined,
  textMengingatSkPromosiGolongan2: undefined,
  textMengingatSkRangkap1: undefined,
  textMengingatSkRangkap2: undefined,
  textMengingatSkRangkap3: undefined,
  textMengingatSkRangkap4: undefined,

  salaryType: undefined,
  idulFitriDate: undefined,
  cutOffProcessPaymentDate: undefined,
  coaJournal: undefined,
  journalCostCenter: undefined,
  startYearCutiPanjang: undefined,
  parameterUrl: undefined,
  includePreviousTaxKpp: false,
  sptNo: undefined,
  sptTahun: undefined,
  payslipNote: undefined,
  maxBpjsK: undefined,
  jkcomElement: undefined,
  jkempElement: undefined,
  jkkElement: undefined,
  jkmElement: undefined,
  jhtcomElement: undefined,
  jhtempElement: undefined,
  maxBpjsJp: undefined,
  jpcomElement: undefined,
  jpempElement: undefined,
  maximalBjbt: undefined,
  percentageBjbt: undefined,
  taxPenaltyPercentage: undefined,
  prosesCalculateRn: false,
  prosesCalculateIn: false,
  prosesCalculateRg: false,
  prosesCalculateIg: false,
  ptkpLajang: undefined,
  ptkpMenikah: undefined,
  ptkpTanggungan: undefined,
  batchPerIteration: undefined,
  roundNominal: undefined,
  rounding: undefined,
  roundingType: undefined,

  username: undefined,
  password: undefined,
  apiLink: undefined,
  lastNipIntegration: undefined,
  hasNextIntegrationMtdd: false,

  medicalLimitStartDate: undefined,
  medicalLimitEndDate: undefined,
  maxViewPage: undefined,
  maxViewPageSpt: undefined,
  emailToEmployeeAndSpv: false,
  emailTemplateAlert: undefined,
  emailTemplateContract: undefined,
  emailTemplatePermanent: undefined,
  whatsappTemplateContract: undefined,
  whatsappTemplatePermanent: undefined,
  installedDate: undefined,
  pensionAge: undefined,
  emailAlertPeriod1: undefined,
  emailAlertPeriod2: undefined,
  emailAlertPeriod3: undefined,
  emailAdminAlert: undefined,
  endOfProbationMonths: undefined,

  accountNameBn: undefined,
  assignmentPayrollName: undefined,
  astekableElement: undefined,
  attendanceProcess: false,
  autoNumber: undefined,
  backPayComponentFixedGross: undefined,
  backPayComponentFixedNett: undefined,
  backPayComponentNonTaxable: undefined,
  backPayComponentVarGross: undefined,
  backPayComponentVarNett: undefined,
  backPayPeriod: undefined,
  bankAccountBn: undefined,
  bankNameBn: undefined,
  batchEmptyExtid: undefined,
  benefitPrintBy: undefined,
  bpjskElementBase: undefined,
  bpjsLimit: undefined,
  bpjstElementBase: undefined,
  compPositionAccountName: undefined,
  compPositionBank: undefined,
  compPositionBankAccount: undefined,
  compPositionName: undefined,
  compPositionTaxFileNumberNpwp: undefined,
  compPositionTaxLocationName: undefined,
  contractEndDateReminderDays: undefined,
  contractEndDateReminderMonths: undefined,
  decimalAffix: undefined,
  dependentAgeLimit: undefined,
  displayBirthday: false,
  earlyInLimitHour: undefined,
  earlyInLimitMinute: undefined,
  earlyOutLimitHour: undefined,
  earlyOutLimitMinute: undefined,
  elementPensiunCompPosition: undefined,
  elementPensiunEmployee: undefined,
  emailAlertPeriodPensiun1: undefined,
  emailAlertPeriodPensiun2: undefined,
  eopReminderDays: undefined,
  eopReminderMonths: undefined,
  graceInLateMinutes: undefined,
  graceOutEarlyMinutes: undefined,
  inOutInterval: undefined,
  isDebug: false,
  isOvertimeRound: false,
  isOvertimeSummary: false,
  isUpdate: false,
  jobTitleEligible: undefined,
  jumlahTanggunganMax: undefined,
  lastAttendanceProcess: undefined,
  lastDateTransferDataMachine: undefined,
  lastLeaveProcess: undefined,
  lateInLimitHour: undefined,
  lateInLimitMinute: undefined,
  lateOutLimitHour: undefined,
  lateOutLimitMinute: undefined,
  loopScheduleProcess: undefined,
  massiveLeave: undefined,
  medicalDependent: undefined,
  noOfDependent: undefined,
  noDays: undefined,
  overtimeAutomaticFull: false,
  overtimeAutomaticMinimum: undefined,
  overtimeAutomaticTotalHour: undefined,
  overtimeGradeEligible: undefined,
  overtimeLimit: undefined,
  overtimeLimitOther: undefined,
  overtimeLockDay: undefined,
  overtimeLockHour: undefined,
  pensionReminderDays: undefined,
  pensionReminderMonths: undefined,
  pensionReminderYears: undefined,
  processJournal: undefined,
  productiveTimeHour: undefined,
  scanCodeBreakIn: undefined,
  scanCodeBreakOut: undefined,
  scanCodeIn: undefined,
  scanCodeOut: undefined,
  startScheduleProcess: undefined,
  summaryOfOvertimeAutomaticMaximum: undefined,
  test: undefined,
  text001: undefined,
  text002: undefined,
  text003: undefined,
  text004: undefined,
  text005: undefined,
  text006: undefined,
  text007: undefined,
  text008: undefined,
  text009: undefined,
  text010: undefined,
  text011: undefined,
  text012: undefined,
  text013: undefined,
  text014: undefined,
  text015: undefined,
  text016: undefined,
  text017: undefined,
  text018: undefined,
  text019: undefined,
  text020: undefined,
  workLocationTaxLocation: undefined,
  workScheduleHour: undefined,
  workScheduleMinute: undefined,

  createdDate: undefined,
  modifiedDate: undefined,
  createdBy: undefined,
  modifiedBy: undefined,
});

const form = reactive<HASettingDTO>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<HASettingDTO>>(
      `/api/hcadmin/settings/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Setting data.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
  const id = route.params.id as string;

  if (isEditMode.value) {
    const ok = await confirm({
      title: 'Discard Changes?',
      message:
        'Are you sure you want to cancel? Any unsaved changes will be lost.',
      confirmText: 'Yes, Discard',
      cancelText: 'No',
      type: 'is-danger',
    });

    if (!ok) return;

    fetchDetail(id);
    router.back();
  } else {
    router.push({
      name: 'setting-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Setting' : 'Save Changes',
    message: isCreateMode.value ? 'Create this setting?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const { id, createdDate, createdBy, modifiedDate, modifiedBy, ...payload } =
      form;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/settings', payload);

      notify({
        type: 'success',
        message: 'Setting created successfully.',
      });

      router.back();
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/settings/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      router.back();
    }
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to save data.',
    });

    console.error(e);
  } finally {
    saving.value = false;
  }
};

const handleClone = () => {
  const clonedData = {
    ...form,
    id: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'setting-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const cloned = history.state?.clonedData;

    if (cloned) {
      Object.assign(form, JSON.parse(cloned));
      form.id = undefined;
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
