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
            permission="payroll.element-value-code.edit"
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
            form="element-value-code-form"
            :permission="
              isCreateMode
                ? 'payroll.element-value-code.create'
                : 'payroll.element-value-code.edit'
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
            permission="payroll.element-value-code.clone"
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
      <ElementValueCodeForm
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

import type { ElementValueCode } from '@/components/payroll/element-value-code/element-value-code';

import ElementValueCodeForm from '@/components/payroll/element-value-code/ElementValueCodeForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'element-value-code-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'element-value-code-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Element Value Code';
  return isEditMode.value
    ? 'Edit Element Value Code'
    : 'Element Value Code Detail';
});

const createEmptyForm = (): ElementValueCode => ({
  id: '',
  name: undefined,
  recordType: undefined,
  payrollElementId: undefined,
  componentValue: undefined,
  positionLevel: undefined,
  assignmentType: undefined,
  employeeStatus: undefined,
  excludeEmployeeStatus: undefined,
  religion: undefined,
  maritalStatus: undefined,
  lengthOfService: undefined,
  lengthOfServiceGroup: undefined,
  branchClassId: undefined,
  companyOfficeId: undefined,
  homeBaseId: undefined,
  gradeId: undefined,
  jobTitleId: undefined,
  organizationId: undefined,
  positionId: undefined,
  workLocationId: undefined,
  startDate: undefined,
  endDate: undefined,
  segment1: undefined,
  segment2: undefined,
});

const form = reactive<ElementValueCode>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<ElementValueCode>>(
      `/api/hcadmin/element-value-codes/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Element Value Code.',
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
      name: 'element-value-code-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Element Value Code' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this Element Value Code?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const {
      id,
      createdDate,
      createdBy,
      modifiedDate,
      modifiedBy,
      branchClass,
      companyOffice,
      homeBase,
      grade,
      jobTitle,
      organization,
      position,
      workLocation,
      ...payload
    } = form as any;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/element-value-codes', payload);

      notify({
        type: 'success',
        message: 'Element Value Code created successfully.',
      });

      router.push({
        name: 'element-value-code',
      });
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/element-value-codes/${idParam}`, payload);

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
    name: 'element-value-code-create',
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
