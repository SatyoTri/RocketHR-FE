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
            color="link"
            size="small"
            icon-left="fas fa-edit"
            @click="toggleEditMode"
            permission="payroll.element.edit"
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
            form="payroll-element-form"
            :permission="
              isCreateMode ? 'payroll.element.create' : 'payroll.element.edit'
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
            permission="payroll.element.clone"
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
      <PayrollElementForm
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

// Sesuaikan path import di bawah dengan struktur folder Anda
import type { HAPayrollElement } from '@/components/payroll/payroll-element/payroll-element';
import PayrollElementForm from '@/components/payroll/payroll-element/PayrollElementForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'payroll-element-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'payroll-element-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Payroll Element';
  return isEditMode.value ? 'Edit Payroll Element' : 'Payroll Element Detail';
});

const createEmptyForm = (): HAPayrollElement => ({
  id: '',
  name: null,
  code: null,
  elementGroup: null,
  noCoa: null,
  displayOnJournal: false,
  coaReportGroupName: null,
  coaReportGroupName2: null,
  elementType: null,
  tax: null,
  isNet: false,
  payrollElement: null,
  startDate: undefined,
  endDate: undefined,
  processSequenceId: undefined,
  processSequenceIdReport: undefined,
  displayOnMonthlyReport: false,
  displayOnPayslip: false,
  isFixedAllowance: false,
  isSeverance: false,
  isUangPisah: false,
  insentiveType: null,
  flagPayrollPayment: null,
  elementValue: undefined,
  isValue: false,
  isRecurring: false,
  isEndDate: false,
  isProrate: false,
  isPaythrough: false,
  sptComponentGroup: null,
  showOnLetter: false,
  payrollInformation: null,
  isBpjsKesComponent: false,
  isBpjsTkJpComponent: false,
  remark: null,
  extId: null,
  needSync: false,
  syncDate: undefined,
});

const form = reactive<HAPayrollElement>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<HAPayrollElement>>(
      `/api/hcadmin/payroll-elements/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Payroll Element.',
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
      name: 'payroll-element-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Payroll Element' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this Payroll Element?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    // Destructure properties that shouldn't be sent to update/create API payload
    const { id, createdDate, createdBy, modifiedDate, modifiedBy, ...payload } =
      form;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/payroll-elements', payload);

      notify({
        type: 'success',
        message: 'Payroll Element created successfully.',
      });

      router.push({
        name: 'payroll-element', // Pastikan nama list route-nya 'payroll-element'
      });
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/payroll-elements/${idParam}`, payload);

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
    name: 'payroll-element-create',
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
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
