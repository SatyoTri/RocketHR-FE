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
            permission="position.organization.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode && !isEditMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="position.organization.delete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="info"
            size="small"
            :loading="saving"
            type="submit"
            form="organization-form"
            :permission="
              isCreateMode
                ? 'position.organization.create'
                : 'position.organization.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.organization.clone"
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

    <OrganizationForm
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

import OrganizationForm from '@/components/position/organization/OrganizationForm.vue';
import type { Organization } from '@/components/position/organization/organization';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'organization-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'organization-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Organization';
  return isEditMode.value ? 'Edit Organization' : 'Organization Detail';
});

const createEmptyForm = (): Organization => ({
  id: null,
  name: null,
  organizationLevelCode: null,
  startDate: null,
  endDate: null,
  organizationLevel: 0,
  organizationSubLevel: 0,
  organizationGroupId: null,
  organizationTracking: null,
  organizationStructureName: null,
  organizationType: null,
  remark: null,
  extId: null,
  companyId: null,
  costCenterId: null,
  organizationStructureVersion: null,
  organizationOrder: null,
  organizationParentId: null,
  workUnit: null,
  organizationCode: null,
  isNeck: false,
  isSolidLine: false,
  isActive: false,
});

const form = reactive<Organization>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<Organization>>(
      `/api/hcadmin/organizations/${id}`
    );

    Object.assign(form, response.data);
  } catch (e: any) {
    notify({
      type: 'error',
      message: e.message || 'Failed to load data Organization.',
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
      name: 'organization-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Organization' : 'Save Changes',
    message: isCreateMode.value ? 'Create this Organization?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      const { id, ...payload } = form;

      await api.post('/api/hcadmin/organizations', payload);

      notify({
        type: 'success',
        message: 'Organization created successfully.',
      });

      router.back();
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/organizations/${id}`, form);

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
    id: '', // Reset ID untuk clone
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'organization-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Organization',
    message: `Are you sure you want to delete Organization "${
      form.name ?? ''
    }"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/organizations/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Organization deleted successfully.',
    });

    const organizationGroupId = route.query.organizationGroupId;
    if (typeof organizationGroupId === 'string') {
      router.push({
        name: 'organization-group-detail',
        params: { id: organizationGroupId },
      });
    } else {
      router.push({ name: 'organization' });
    }
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Organization.',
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

    const organizationGroupId = route.query.organizationGroupId;
    if (typeof organizationGroupId === 'string') {
      const organizationGroupName =
        typeof route.query.organizationGroupName === 'string'
          ? route.query.organizationGroupName
          : null;

      form.organizationGroupId = organizationGroupId;
      form.organizationGroup = {
        id: organizationGroupId,
        name: organizationGroupName,
        picRecruitmentEmploymentId: null,
      };
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
