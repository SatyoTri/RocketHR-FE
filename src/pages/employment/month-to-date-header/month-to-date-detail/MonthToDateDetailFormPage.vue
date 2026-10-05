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
            permission="employment.month-to-date-detail.edit"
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
            form="month-to-date-detail-form"
            :permission="
              isCreateMode
                ? 'employment.month-to-date-detail.create'
                : 'employment.month-to-date-detail.edit'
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
            permission="employment.month-to-date-detail.clone"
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
      <MonthToDateDetailForm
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
import type { MonthToDateDetail } from '@/components/employment/month-to-date-header/month-to-date-detail/month-to-date-detail';
import MonthToDateDetailForm from '@/components/employment/month-to-date-header/month-to-date-detail/MonthToDateDetailForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(
  () => route.name === 'month-to-date-detail-create'
);

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'month-to-date-detail-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Month To Date Detail';
  return isEditMode.value
    ? 'Edit Month To Date Detail'
    : 'Month To Date Detail';
});

const createEmptyForm = (): MonthToDateDetail => ({
  id: '',
  idBackup: undefined,
  monthlyHeaderIdBackup: undefined,
  elementName: undefined,
  elementType: undefined,
  elementGroup: undefined,
  totalElementValue: undefined,
  sequenceNo: undefined,
  elementCoa: undefined,
  parentCostCenter: undefined,
  onPaySlip: false,
  extId: undefined,
  syncDate: undefined,
  monthlyHeaderId:
    (route.query.monthlyHeaderId as string) ||
    (history.state?.defaultMonthlyHeaderId as string) ||
    undefined,
  payrollElement: undefined,
  elementValue: undefined,
  elementValueFull: undefined,
  isNet: undefined,
  elementId: undefined,
  ytdhCompanyName: undefined,
  ytdhCurrentYear: undefined,
  ytdhEmployeeNo: undefined,
  ytdhEmployeeName: undefined,
  ytdhPositionName: undefined,
  ytdhOrganizationName: undefined,
  ytdhPayrollGroup: undefined,
  preMtdDetailId: undefined,
  payrollElementFormula: undefined,
  rowNum: undefined,
  elementGroupFormula: undefined,
  different: undefined,
  isDifferentType: undefined,
  tax: undefined,
  remark: undefined,
  paymentStartDate: undefined,
  sptComponentGroupText: undefined,
  sptComponentGroup: undefined,
  previousElementValueResult: undefined,
  isBpjsGroup: false,
  effectiveDate: undefined,
});

const form = reactive<MonthToDateDetail>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<MonthToDateDetail>>(
      `/api/hcadmin/month-to-date-details/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Month To Date Detail data.',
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
      name: 'month-to-date-detail-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Month To Date Detail' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this month to date detail?'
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
      monthlyHeader,
      element,
      ...payload
    } = form;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/month-to-date-details', payload);

      notify({
        type: 'success',
        message: 'Month to date detail created successfully.',
      });

      router.back();
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/month-to-date-details/${idParam}`, payload);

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
    idBackup: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'month-to-date-detail-create',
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
      form.id = '';
      form.idBackup = undefined;
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
