<template>
  <div>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton></BackButton>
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
            permission="employee.education.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="info"
            size="small"
            icon-left="fas fa-save"
            :loading="saving"
            @click="handleSave"
            :permission="
              isCreateMode
                ? 'employee.education.create'
                : 'employee.education.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            icon-left="fas fa-copy"
            :loading="saving"
            @click="handleClone"
            permission="employee.education.clone"
          >
            Clone
          </Button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">Loading data...</button>
    </div>

    <EducationFormDetail
      v-else
      :form="form"
      :isEditMode="isEditMode"
      :is-create-mode="isCreateMode"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import EducationFormDetail from '@/components/employee/education/EducationForm.vue';
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';
import { type EducationDto } from '@/components/employee/education/education';
import { api } from '@/boot/axios';
import type { DefaultResponse } from '@/types/response';

import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const saving = ref(false);

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Education';
  return isEditMode.value ? 'Edit Education' : 'Education Detail';
});

const isCreateMode = computed(() => route.name === 'employee-education-create');
const isEditMode = computed(
  () => isCreateMode.value || route.name === 'employee-education-edit'
);

const createEmptyForm = (): EducationDto => ({
  id: '',
  createdDate: '',
  modifiedDate: '',
  createdBy: '',
  modifiedBy: '',
  extId: '',
  uuid: '',
  employeeNo: 0,
  employeeId: route.query.employeeId ? String(route.query.employeeId) : '',
  fullName: '',
  institutionName: '',
  educationType: '',
  faculty: '',
  major: '',
  country: '',
  stateOrProvince: '',
  city: '',
  startYear: '',
  startMonth: '',
  endYear: '',
  endMonth: '',
  gpaScale: '',
  gpa: '',
  skillAbility: '',
  specialization: '',
  certificationNo: '',
  certificateDate: '',
  desertationTitle: '',
  bdefault: 'false',
  syncDate: '',
});

const form = reactive<EducationDto>(createEmptyForm());

const formatDate = (timestamp: number | string | null) => {
  if (!timestamp) return '';
  return new Date(timestamp).toISOString().split('T')[0];
};

const fetchEducationDetail = async (educationId: string) => {
  loading.value = true;
  try {
    const response = await api.get<DefaultResponse<EducationDto>>(
      `/api/hcadmin/educations/${educationId}`
    );

    Object.assign(form, {
      ...response.data,
      certificateDate: formatDate(response.data.certificateDate as any),
    });
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to load education details. Please try again.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
  const educationId = route.params.id as string;

  if (isEditMode.value) {
    const isConfirmed = await confirm({
      title: 'Discard Changes?',
      message:
        'Are you sure you want to cancel? Any unsaved changes will be lost.',
      confirmText: 'Yes, Discard',
      cancelText: 'No, Keep Editing',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    fetchEducationDetail(educationId);
    router.back();
  } else {
    router.push({
      name: 'employee-education-edit',
      params: { id: educationId },
    });
  }
};

const handleSave = async () => {
  const isConfirmed = await confirm({
    title: isCreateMode.value ? 'Create Education' : 'Save Changes',
    message: isCreateMode.value
      ? 'Are you sure you want to create this new education record?'
      : 'Are you sure you want to save these changes?',
    confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',
    type: 'is-success',
  });

  if (!isConfirmed) return;

  saving.value = true;
  try {
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/educations', form);
      notify({ type: 'success', message: 'Education data created successfully!' });

      if (form.employeeId) {
        router.push({
          name: 'employee-education',
          params: { id: form.employeeId },
        });
      } else {
        router.push({ name: 'employee-education' });
      }
    } else {
      const educationId = route.params.id as string;
      await api.put(`/api/hcadmin/educations/${educationId}`, form);
      notify({ type: 'success', message: 'Changes saved successfully!' });

      router.back();
    }
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to save education data. Please check your input.',
    });
    console.error('Failed to save education data', error);
  } finally {
    saving.value = false;
  }
};

const handleClone = async () => {
  const clonedData = {
    ...form,
  };

  notify({
    type: 'info',
    message: 'Opening creation form with copied data...',
  });

  router.push({
    name: 'employee-education-create',
    state: { clonedData: JSON.stringify(clonedData) },
  });
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());
    return;
  }

  const educationId = route.params.id as string | undefined;
  if (educationId) {
    fetchEducationDetail(educationId);
  }
});
</script>
