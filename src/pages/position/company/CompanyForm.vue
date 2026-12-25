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
            permission="position.company.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode && !isEditMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="position.company.delete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="company-form"
            :permission="
              isCreateMode ? 'position.company.create' : 'position.company.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.company.clone"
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

    <CompanyForm
      v-else
      :form="form"
      :is-edit-mode="isEditMode"
      :is-create-mode="isCreateMode"
      @submit="handleSave"
      @update:company-logo="(file) => (companyLogoFile = file)"
      @update:culture-logo="(file) => (cultureLogoFile = file)"
    />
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

import CompanyForm from '@/components/position/company/CompanyForm.vue';
import type { Company } from '@/components/position/company/company';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const companyLogoFile = ref<File | null>(null);
const cultureLogoFile = ref<File | null>(null);

const isCreateMode = computed(() => route.name === 'company-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'company-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Company';
  return isEditMode.value ? 'Edit Company' : 'Company Detail';
});

const createEmptyForm = (): Company => ({
  id: null,
  accountName: null,
  name: null,
  companyCode: null,
  shortName: null,
  companyVision: null,
  companyMission: null,
  corporateCulture: null,
  remark: null,
  companyStartDate: null,
  companyEndDate: null,
  companyType: null,
  businessType: null,
  authorizedEmployee: null,
  companyCountryId: null,
  companyCityId: null,
  companyAddress: null,
  companyZipCode: null,
  companyPhone: null,
  companyFax: null,
  companyEmail: null,
  bankId: null,
  bankAccount: null,
  taxFileNumber: null,
  taxLocationId: null,
  companyLogo: null,
  cultureLogo: null,
});

const form = reactive<Company>(createEmptyForm());

const toDateInputValue = (value?: string | Date | null): string | null => {
  if (!value) return null;
  if (typeof value === 'string') {
    const match = value.match(/^(\d{4}-\d{2}-\d{2})/);
    if (match) return match[1];
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<Company>>(
      `/api/hcadmin/companies/${id}`
    );

    const data = response.data;
    Object.assign(form, data, {
      companyStartDate: toDateInputValue(data?.companyStartDate),
      companyEndDate: toDateInputValue(data?.companyEndDate),
    });
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Company.',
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

    companyLogoFile.value = null;
    cultureLogoFile.value = null;

    fetchDetail(id);
    router.push({
      name: 'company-edit',
      params: { id },
    });
  } else {
    router.push({
      name: 'company-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Company' : 'Save Changes',
    message: isCreateMode.value ? 'Create this Company?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const formData = new FormData();

    formData.append(
      'data',
      new Blob([JSON.stringify(form)], { type: 'application/json' })
    );

    if (companyLogoFile.value) {
      formData.append('companyLogo', companyLogoFile.value);
    }

    if (cultureLogoFile.value) {
      formData.append('cultureLogo', cultureLogoFile.value);
    }

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/companies', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      notify({
        type: 'success',
        message: 'Company created successfully.',
      });

      router.push({ name: 'company' });
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/companies/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      router.back();
    }
  } catch (e: any) {
    notify({
      type: 'error',
      message: e.message || 'Failed to save data.',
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
    companyLogo: null,
    cultureLogo: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'company-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Company',
    message: `Are you sure you want to delete Company "${form.name ?? ''}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/companies/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Company deleted successfully.',
    });

    router.push({ name: 'company' });
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Company.',
    });
    console.error(error);
  }
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const cloned = history.state?.clonedData;

    if (cloned) {
      Object.assign(form, JSON.parse(cloned));
      form.id = null;
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
