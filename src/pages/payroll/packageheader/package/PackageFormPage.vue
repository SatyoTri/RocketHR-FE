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
            permission="payroll.package.edit"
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
            form="package-form"
            :permission="
              isCreateMode ? 'payroll.package.create' : 'payroll.package.edit'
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
            permission="payroll.package.clone"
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
      <PackageForm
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

import type { PackageItem } from '@/components/payroll/package-header/package/package';
import PackageForm from '@/components/payroll/package-header/package/PackageForm.vue';
import type { PackageHeader } from '@/components/payroll/package-header/package-header';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'package-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'package-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Package';
  return isEditMode.value ? 'Edit Package' : 'Package Detail';
});

const createEmptyForm = (): PackageItem => ({
  id: '',
  name: undefined,
  payrollElementId: undefined,
  packageHeaderId: undefined,
  extId: undefined,
});

const form = reactive<PackageItem>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<PackageItem>>(
      `/api/hcadmin/packages/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Package data.',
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
      name: 'package-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Package' : 'Save Changes',
    message: isCreateMode.value ? 'Create this Package?' : 'Save changes?',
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
      payrollElement,
      packageHeader,
      ...payload
    } = form;

    const packageHeaderId = route.query.packageHeaderId as string;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/packages', payload);

      notify({
        type: 'success',
        message: 'Package created successfully.',
      });

      if (packageHeaderId) {
        router.push({
          name: 'package-header-detail',
          params: { id: packageHeaderId },
        });
      } else {
        router.push({
          name: 'package-payment-salary',
        });
      }
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/packages/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      if (packageHeaderId) {
        router.push({
          name: 'package-header-detail',
          params: { id: packageHeaderId },
        });
      } else {
        router.back();
      }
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
    name: 'package-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

onMounted(async () => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const packageHeaderId = route.query.packageHeaderId as string;

    if (packageHeaderId) {
      const response = await api.get<DefaultResponse<PackageHeader>>(
        `api/hcadmin/package-headers/${packageHeaderId}`
      );

      form.packageHeaderId = response.data.id;
      form.packageHeader = response.data;
    }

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
