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
            permission="position.tax-location.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode && !isEditMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="position.tax-location.delete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="tax-location-form"
            :permission="
              isCreateMode
                ? 'position.tax-location.create'
                : 'position.tax-location.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.tax-location.clone"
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

    <TaxLocationForm
      v-else
      :form="form"
      :is-edit-mode="isEditMode"
      :is-create-mode="isCreateMode"
      @submit="handleSave"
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

import TaxLocationForm from '@/components/position/tax-location/TaxLocationForm.vue';
import type { TaxLocation } from '@/components/position/tax-location/tax-location';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'tax-location-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'tax-location-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Tax Location';
  return isEditMode.value ? 'Edit Tax Location' : 'Tax Location Detail';
});

const createEmptyForm = (): TaxLocation => ({
  id: null,
  name: null,
  taxLocation: null,
  taxLocationTaxNo: null,
  noKpp: null,
  taxLocationKlu: null,
  taxAuthorize: null,
  employmentId: null,
  taxLocationAuthorizeEmployeeNpwp: null,
  taxLocationAddress: null,
  countryId: null,
  stateId: null,
  cityId: null,
  zipCode: null,
  phone: null,
  locationFax: null,
});

const form = reactive<TaxLocation>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<TaxLocation>>(
      `/api/hcadmin/tax-locations/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Tax Location.',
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
      name: 'tax-location-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Tax Location' : 'Save Changes',
    message: isCreateMode.value ? 'Create this Tax Location?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/tax-locations', form);

      notify({
        type: 'success',
        message: 'Tax Location created successfully.',
      });

      router.back();
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/tax-locations/${id}`, form);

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
    id: '',
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'tax-location-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Tax Location',
    message: `Are you sure you want to delete Tax Location "${
      form.name ?? ''
    }"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/tax-locations/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Tax Location deleted successfully.',
    });

    router.push({ name: 'tax-location' });
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Tax Location. ',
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
