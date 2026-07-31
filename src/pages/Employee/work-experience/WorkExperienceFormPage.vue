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
          >
            Clone
          </Button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">Memuat data...</button>
    </div>

    <WorkExperienceForm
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

import WorkExperienceForm from '@/components/employee/workexperience/WorkExperienceForm.vue';
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import { WorkExperienceDto } from '@/components/employee/workexperience/work-experience';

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

const isCreateMode = computed(() => route.name === 'work-experience-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'work-experience-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) {
    return 'Create Work Experience';
  }

  return isEditMode.value ? 'Edit Work Experience' : 'Work Experience Detail';
});

const createEmptyForm = (): WorkExperienceDto => ({
  id: '',

  employeeId: route.query.employeeId ? String(route.query.employeeId) : '',

  employeeName: '',
  username: '',

  jobTittle: '',

  jobDescription: '',

  achievement: '',

  startYear: '',

  endYear: '',

  resignationReason: '',

  companyName: '',

  companyAddress: '',

  companyPhone: '',

  createdDate: '',
  modifiedDate: '',
});

const form = reactive<WorkExperienceDto>(createEmptyForm());

const fetchWorkExperienceDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<WorkExperienceDto>>(
      `/api/hcadmin/workexperiences/${id}`
    );

    Object.assign(form, response.data);
  } catch (error) {
    notify({
      type: 'error',
      message: 'Gagal memuat detail pengalaman kerja. Silakan coba lagi.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
  const id = route.params.id as string;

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

    fetchWorkExperienceDetail(id);

    router.back();
  } else {
    router.push({
      name: 'work-experience-edit',

      params: {
        id,
      },
    });
  }
};

const handleSave = async () => {
  const isConfirmed = await confirm({
    title: isCreateMode.value ? 'Create Work Experience' : 'Save Changes',

    message: isCreateMode.value
      ? 'Are you sure you want to create this new work experience record?'
      : 'Are you sure you want to save these changes?',

    confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',

    type: 'is-success',
  });

  if (!isConfirmed) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/workexperiences', form);

      notify({
        type: 'success',

        message: 'Data pengalaman kerja berhasil dibuat!',
      });

      if (form.employeeId) {
        router.push({
          name: 'work-experience',

          params: {
            id: form.employeeId,
          },
        });
      } else {
        router.push({
          name: 'work-experience',
        });
      }
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/workexperiences/${id}`, form);

      notify({
        type: 'success',

        message: 'Perubahan berhasil disimpan!',
      });

      router.back();
    }
  } catch (error) {
    notify({
      type: 'error',

      message:
        'Gagal menyimpan data pengalaman kerja. Periksa kembali input Anda.',
    });

    console.error('Gagal menyimpan work experience', error);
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

    message: 'Membuka form pembuatan dengan data yang disalin...',
  });

  router.push({
    name: 'employee-work-experience-create',

    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    return;
  }

  const id = route.params.id as string | undefined;

  if (id) {
    fetchWorkExperienceDetail(id);
  }
});
</script>
