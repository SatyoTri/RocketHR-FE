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
            permission="position.organization-group.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode && !isEditMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="position.organization-group.delete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="organization-group-form"
            :permission="
              isCreateMode
                ? 'position.organization-group.create'
                : 'position.organization-group.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.organization-group.clone"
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

    <OrganizationGroupForm
      v-else
      :form="form"
      :is-edit-mode="isEditMode"
      :is-create-mode="isCreateMode"
      @submit="handleSave"
    />

    <div v-if="!isCreateMode && form.id">
      <CollabsibleSection title="Organization List" :default-open="true">
        <template #header-actions>
          <Button
            color="secondary"
            size="small"
            @click="goCreateOrganization"
            permission="position.organization.create"
          >
            Add Organization
          </Button>
        </template>

        <OrganizationTable
          :search-keyword="''"
          :organization-group-id="form.id"
        />
      </CollabsibleSection>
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

import OrganizationGroupForm from '@/components/position/organization-group/OrganizationGroupForm.vue';
import type { OrganizationGroup } from '@/components/position/organization-group/organization-group';
import OrganizationTable from '@/components/position/organization/OrganizationTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const goCreateOrganization = () => {
  router.push({
    name: 'organization-create',
    query: {
      organizationGroupId: form.id ?? '',
      organizationGroupName: form.name ?? '',
    },
  });
};

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'organization-group-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'organization-group-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Organization Group';
  return isEditMode.value
    ? 'Edit Organization Group'
    : 'Organization Group Detail';
});

const createEmptyForm = (): OrganizationGroup => ({
  id: null,
  name: null,
  picRecruitmentEmploymentId: null,
  picRecruitmentName: null,
  picRecruitmentNIK: null,
});

const form = reactive<OrganizationGroup>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<OrganizationGroup>>(
      `/api/hcadmin/organization-groups/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Organization Group.',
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
      name: 'organization-group-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Organization Group' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this Organization Group?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      const { id, ...payload } = form;

      await api.post('/api/hcadmin/organization-groups', payload);

      notify({
        type: 'success',
        message: 'Organization Group created successfully.',
      });

      router.back();
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/organization-groups/${id}`, form);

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
    name: 'organization-group-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Organization Group',
    message: `Are you sure you want to delete Organization Group "${
      form.name ?? ''
    }"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/organization-groups/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Organization Group deleted successfully.',
    });

    router.push({ name: 'organization-group' });
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Organization Group.',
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
