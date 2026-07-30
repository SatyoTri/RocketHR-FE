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

    <FamilyFormDetail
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

import FamilyFormDetail from '@/components/employee/family/FamilyForm.vue';
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import { FamilyDto } from '@/components/employee/family/family';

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
  if (isCreateMode.value) return 'Create Family';

  return isEditMode.value ? 'Edit Family' : 'Family Detail';
});

const isCreateMode = computed(() => route.name === 'family-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'family-edit'
);

const formatDate = (timestamp: number | string | null) => {
  if (!timestamp) return '';
  return new Date(timestamp).toISOString().split('T')[0];
};

const createEmptyForm = (): FamilyDto => ({
  id: '',
  employeeId: route.query.employeeId ? String(route.query.employeeId) : '',

  name: '',
  relationship: undefined,
  gender: undefined,

  birthDate: '',
  birthPlace: '',

  maritalStatus: undefined,
  marriedDate: '',

  dependentNo: 0,
  isCovered: '',

  aliveStatus: undefined,
  deceaseDate: '',

  nationality: undefined,
  bloodType: '',

  occupation: '',

  nik: '',
  familyCardNo: '',

  address: '',
  city: '',
  zipCode: '',

  phone: '',
  email: '',
});

const form = reactive<FamilyDto>(createEmptyForm());

const fetchFamilyDetail = async (familyId: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<FamilyDto>>(
      `/api/hcadmin/families/${familyId}`
    );

    Object.assign(form, {
      ...response.data,
      birthDate: formatDate(response.data.birthDate as any),
      marriedDate: formatDate(response.data.marriedDate as any),
      deceaseDate: formatDate(response.data.deceaseDate as any),
    });
  } catch (error) {
    notify({
      type: 'error',
      message: 'Gagal memuat detail keluarga. Silakan coba lagi.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
  const familyId = route.params.id as string;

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

    fetchFamilyDetail(familyId);

    router.back();
  } else {
    router.push({
      name: 'family-edit',
      params: {
        id: familyId,
      },
    });
  }
};

const handleSave = async () => {
  const isConfirmed = await confirm({
    title: isCreateMode.value ? 'Create Family' : 'Save Changes',

    message: isCreateMode.value
      ? 'Are you sure you want to create this new family record?'
      : 'Are you sure you want to save these changes?',

    confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',

    type: 'is-success',
  });

  if (!isConfirmed) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/families', form);

      notify({
        type: 'success',
        message: 'Data keluarga berhasil dibuat!',
      });

      if (form.employeeId) {
        router.push({
          name: 'family',
          params: {
            id: form.employeeId,
          },
        });
      } else {
        router.push({
          name: 'family',
        });
      }
    } else {
      const familyId = route.params.id as string;

      await api.put(`/api/hcadmin/families/${familyId}`, form);

      notify({
        type: 'success',
        message: 'Perubahan berhasil disimpan!',
      });

      router.back();
    }
  } catch (error) {
    notify({
      type: 'error',
      message: 'Gagal menyimpan data keluarga. Periksa kembali input Anda.',
    });

    console.error('Gagal menyimpan data keluarga', error);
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
    name: 'employee-family-create',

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

  const familyId = route.params.id as string | undefined;

  if (familyId) {
    fetchFamilyDetail(familyId);
  }
});
</script>
