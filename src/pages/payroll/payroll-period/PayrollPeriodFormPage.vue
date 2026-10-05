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
            permission="payroll.payroll-period.edit"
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
            form="payroll-period-form"
            :permission="
              isCreateMode
                ? 'payroll.payroll-period.create'
                : 'payroll.payroll-period.edit'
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
            permission="payroll.payroll-period.clone"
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
      <PayrollPeriodForm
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

import { PayrollPeriod } from '@/components/payroll/payroll-period/payroll-period';
import PayrollPeriodForm from '@/components/payroll/payroll-period/PayrollPeriodForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'payroll-period-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'payroll-period-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Payroll Period';
  return isEditMode.value ? 'Edit Payroll Period' : 'Payroll Period Detail';
});

const createEmptyForm = (): PayrollPeriod => ({
  id: '',
  name: '',
  code: '',
  periodDate: undefined,
  remark: '',
  isCalculateTax: false,
  salaryEndMonth: false,
  salaryStartDate: undefined,
  salaryEndDate: undefined,
  attendanceEndMonth: false,
  attendanceStartDate: undefined,
  attendanceEndDate: undefined,
  overtimeEndMonth: false,
  overtimeStartDate: undefined,
  overtimeEndDate: undefined,
});

const form = reactive<PayrollPeriod>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<PayrollPeriod>>(
      `/api/hcadmin/payroll-periods/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Payroll Period.',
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
      name: 'payroll-period-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Payroll Period' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this Payroll Period?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const { id, createdDate, createdBy, modifiedDate, modifiedBy, ...payload } =
      form;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/payroll-periods', payload);

      notify({
        type: 'success',
        message: 'Payroll Period created successfully.',
      });

      router.push({
        name: 'payroll-period',
      });
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/payroll-periods/${idParam}`, payload);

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
    name: 'payroll-period-create',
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
