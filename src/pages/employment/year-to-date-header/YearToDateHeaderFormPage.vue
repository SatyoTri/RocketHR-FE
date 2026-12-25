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
            @click="toggleEditMode"
            permission="employment.year-to-date-header.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="info"
            size="small"
            :loading="saving"
            type="submit"
            form="year-to-date-header-form"
            :permission="
              isCreateMode
                ? 'employment.year-to-date-header.create'
                : 'employment.year-to-date-header.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            @click="handleClone"
            permission="employment.year-to-date-header.clone"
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
      <YearToDateHeaderForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        :is-employment-locked="isEmploymentLocked"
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
import type { YearToDateHeader } from '@/components/employment/yeartodateheader/year-to-date-header';
import type { Employment } from '@/components/employment/employment';
import YearToDateHeaderForm from '@/components/employment/yeartodateheader/YearToDateHeaderForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isEmploymentDetailMode = computed(() =>
  String(route.name).startsWith('employment-year-to-date-header')
);
const isEmploymentLocked = computed(() => isEmploymentDetailMode.value);

const isCreateMode = computed(
  () =>
    route.name === 'year-to-date-header-create' ||
    route.name === 'employment-year-to-date-header-create'
);

const isEditMode = computed(
  () =>
    isCreateMode.value ||
    route.name === 'year-to-date-header-edit' ||
    route.name === 'employment-year-to-date-header-edit'
);

const recordId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.yearToDateHeaderId as string | undefined)
    : (route.params.id as string | undefined)
);

const employmentId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.id as string | undefined)
    : undefined
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Year To Date Header';
  return isEditMode.value
    ? 'Edit Year To Date Header'
    : 'Year To Date Header Detail';
});

const createEmptyForm = (): YearToDateHeader => ({
  id: '',
  idBackup: undefined,
  employmentIdBackup: undefined,
  isFinalSptNo: false,
  currentMonth2Digit: undefined,
  currentYear: undefined,
  sptNo: undefined,
  effectiveMonth2Digit: undefined,
  companyNpwp: undefined,
  companyName: undefined,
  taxStatus: undefined,
  taxType: undefined,
  gajiPensiunJht: undefined,
  currentTaxAllowance: undefined,
  tunjanganLainnya: undefined,
  honorarium: undefined,
  premiAsuransi: undefined,
  penerimaanNatura: undefined,
  tantiemBonus: undefined,
  jumlahPhBruto: undefined,
  currentBjbtFormula: undefined,
  iuranPensiun: undefined,
  jumlahPengurangan: undefined,
  jumlahPenghasilanNeto: undefined,
  previousNetIncome: undefined,
  jumlahPenghasilanNetoSetahun: undefined,
  currentKptkp: undefined,
  pkpSetahun: undefined,
  pphPasal21PkpSetahun: undefined,
  previousTax: undefined,
  previousTaxPenalty: undefined,
  pph21Terhutang: undefined,
  pph21TelahDipotongDanDilunasi: undefined,
  totalAllowance: undefined,
  totalDeduction: undefined,
  currentTaxGross: undefined,
  currentTaxPenalty: undefined,
  currentRegularGross: undefined,
  currentIrregularGross: undefined,
  currentTaxSaving: undefined,
  currentTakeHomePay: undefined,
  currentRegularNet: undefined,
  currentIrregularNet: undefined,
  previousPph21Yearly: undefined,
  previousOtherPtkp: undefined,
  previousKptkp: undefined,
  previousBjbpt: undefined,
  pengaliSpt14: undefined,
  jumlahPenghasilanNoteSetahunProrate: undefined,
  pkpSetahunProrate: undefined,
  currentTaxReggross: undefined,
  currentTaxIrregross: undefined,
  currentTaxAllowanceExEmployee: undefined,
  currentTaxRegnet: undefined,
  currentTaxIrregnet: undefined,
  pageReportSpt: undefined,
  jobTitleName: undefined,
  extId: undefined,
  npwpNo: undefined,
  syncDate: undefined,
  employmentId:
    employmentId.value ||
    (route.query.employmentId as string) ||
    (history.state?.defaultEmploymentId as string) ||
    undefined,
  // name: undefined,
  companyId: undefined,
  taxLocationId: undefined,
  effectiveMonthText: undefined,
  taxFileNo: undefined,
  currentMonthText: undefined,
  positionId: undefined,
  currentPeriod: undefined,
  jobTitleId: undefined,
  organizationId: undefined,
  previousPeriod: undefined,
  kppMutation: undefined,
  terminateProcess: false,
  payrollProcessFlag: false,
  effectiveDate: undefined,
});

const form = reactive<YearToDateHeader>(createEmptyForm());

const fetchEmployment = async () => {
  if (!employmentId.value) return;

  form.employmentId = employmentId.value;

  try {
    const response = await api.get<DefaultResponse<Employment>>(
      `/api/hcadmin/employments/${employmentId.value}`
    );
    form.employment = response.data;
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to load employment data.',
    });
    console.error(error);
  }
};

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<YearToDateHeader>>(
      `/api/hcadmin/year-to-date-headers/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Year To Date Header data.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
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

    if (isEmploymentDetailMode.value && employmentId.value) {
      router.push({
        name: 'employment-year-to-date-header',
        params: { id: employmentId.value },
      });
    } else {
      router.back();
    }
  } else {
    router.push({
      name: isEmploymentDetailMode.value
        ? 'employment-year-to-date-header-edit'
        : 'year-to-date-header-edit',
      params: isEmploymentDetailMode.value
        ? { id: employmentId.value, yearToDateHeaderId: recordId.value }
        : { id: recordId.value },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Year To Date Header' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this year to date header?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const {
      id,
      idBackup,
      createdDate,
      createdBy,
      modifiedDate,
      modifiedBy,
      uuid,
      employment,
      company,
      taxLocation,
      position,
      jobTitle,
      organization,
      ...payload
    } = form;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/year-to-date-headers', payload);

      notify({
        type: 'success',
        message: 'Year to date header created successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-year-to-date-header',
          params: { id: employmentId.value },
        });
      } else {
        router.back();
      }
    } else {
      const idParam = recordId.value;
      if (!idParam) throw new Error('Year to date header ID is required.');

      await api.put(`/api/hcadmin/year-to-date-headers/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-year-to-date-header',
          params: { id: employmentId.value },
        });
      } else {
        router.back();
      }
    }
  } catch (e: any) {
    notify({
      type: 'error',
      message: e?.message || 'Failed to save data.',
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
    idBackup: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: isEmploymentDetailMode.value
      ? 'employment-year-to-date-header-create'
      : 'year-to-date-header-create',
    ...(isEmploymentDetailMode.value
      ? { params: { id: employmentId.value } }
      : {}),
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

onMounted(async () => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const cloned = history.state?.clonedData;

    if (cloned) {
      Object.assign(form, JSON.parse(cloned));
      form.id = '';
      form.idBackup = undefined;
    }

    await fetchEmployment();
    return;
  }

  if (recordId.value) {
    fetchDetail(recordId.value);
  }
});
</script>
