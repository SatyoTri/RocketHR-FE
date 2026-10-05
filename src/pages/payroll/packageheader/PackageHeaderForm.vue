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
            permission="payroll.package-header.edit"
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
            form="package-header-form"
            :permission="
              isCreateMode
                ? 'payroll.package-header.create'
                : 'payroll.package-header.edit'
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
            permission="payroll.package-header.clone"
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
      <PackageHeaderForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        @submit="handleSave"
      />

      <div v-if="!isCreateMode && form.id" class="mt-6">
        <div class="mb-6">
          <div class="level mb-4">
            <div class="level-left">
              <h2 class="title is-5 mb-0">Package List</h2>
            </div>

            <div class="level-right">
              <Button
                color="secondary"
                size="small"
                icon-left="fas fa-plus"
                @click="goCreatePackage"
                permission="payroll.package.create"
              >
                Add Package
              </Button>
            </div>
          </div>

          <PackageTable :search-keyword="''" :package-header-id="form.id" />
        </div>

        <hr class="my-6" />

        <div>
          <div class="level mb-4">
            <div class="level-left">
              <h2 class="title is-5 mb-0">Package Payment Salary List</h2>
            </div>

            <div class="level-right">
              <Button
                color="secondary"
                size="small"
                icon-left="fas fa-plus"
                @click="goCreatePaymentSalary"
                permission="payroll.package-payment-salary.create"
              >
                Add Payment Salary
              </Button>
            </div>
          </div>

          <PackagePaymentSalaryTable
            :search-keyword="''"
            :package-header-id="form.id"
          />
        </div>
      </div>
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

import PackageHeaderForm from '@/components/payroll/package-header/PackageHeaderForm.vue';
import type { PackageHeader } from '@/components/payroll/package-header/package-header';
import PackagePaymentSalaryTable from '@/components/payroll/package-header/package-payment-salary/PackagePaymentSalaryTable.vue';
import PackageTable from '@/components/payroll/package-header/package/PackageTable.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const goCreatePackage = () => {
  router.push({
    name: 'package-create',
    query: {
      packageHeaderId: form.id,
    },
  });
};

const goCreatePaymentSalary = () => {
  router.push({
    name: 'package-payment-salary-create',
    query: {
      packageHeaderId: form.id,
    },
  });
};

const isCreateMode = computed(() => route.name === 'package-header-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'package-header-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Package Header';
  return isEditMode.value ? 'Edit Package Header' : 'Package Header Detail';
});

const createEmptyForm = (): PackageHeader => ({
  id: '',
  name: undefined,
  companyId: undefined,
  extId: undefined,
});

const form = reactive<PackageHeader>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<PackageHeader>>(
      `/api/hcadmin/package-headers/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Package Header.',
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
      name: 'package-header-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Package Header' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this Package Header?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      const { id, ...payload } = form;

      await api.post('/api/hcadmin/package-headers', payload);

      notify({
        type: 'success',
        message: 'Package Header created successfully.',
      });

      router.push({
        name: 'package-header',
      });
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/package-headers/${id}`, form);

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
    id: '',
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'package-header-create',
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
