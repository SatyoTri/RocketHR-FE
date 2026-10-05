<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton></BackButton>
        <div>
          <h1 class="title is-4 mb-1">{{ pageTitle }}</h1>
        </div>
      </div>

      <div class="level-right">
        <Button
          v-if="!isCreateMode"
          color="secondary"
          size="small"
          icon-left="fas fa-edit"
          @click="toggleEditMode"
        >
          {{ isEditMode ? 'Cancel' : 'Edit' }}
        </Button>
        <Button
          color="info"
          size="small"
          icon-left="fas fa-save"
          :loading="saving"
          @click="handleSave"
        >
          {{ isCreateMode ? 'Create' : 'Save' }}
        </Button>
        <Button
          color="success"
          size="small"
          icon-left="fas fa-save"
          :loading="saving"
          @click="handleSave"
        >
          Clone
        </Button>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">
        Loading data...
      </button>
    </div>
    <RoleForm :form="form" :is-edit-mode="isEditMode"></RoleForm>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import type { Role, RolePermission } from '@/components/role/role';
import { api } from '@/boot/axios';
import type { DefaultResponse } from '@/types/response';

import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import RoleForm from '@/components/role/RoleForm.vue';

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const saving = ref(false);

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const isCreateMode = computed(() => route.name === 'role-create');
const isEditMode = computed(() => {
  return isCreateMode.value || route.name === 'role-edit';
});

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Role';
  return isEditMode.value ? 'Edit Role' : 'Role Detail';
});

const createEmptyForm = (): Role => ({
  id: '',
  name: '',
  permissionIds: [],
});

const form = reactive<Role>(createEmptyForm());

const fetchRoleDetail = async (roleId: string) => {
  loading.value = true;

  try {
    const [roleResponse, permissionResponse] = await Promise.all([
      api.get<DefaultResponse<Role>>(`/api/hcadmin/roles/${roleId}`),
      api.get<DefaultResponse<RolePermission[]>>(
        `/api/hcadmin/role-permissions/role/${roleId}`
      ),
    ]);

    Object.assign(form, roleResponse.data);

    form.permissionIds = permissionResponse.data.map((x) => x.permissionId);
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to load detail role.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
  const roleId = route.params.id as string;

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

    await fetchRoleDetail(roleId);

    router.push({
      name: 'role-detail',
      params: {
        id: roleId,
      },
    });

    return;
  }

  router.push({
    name: 'role-edit',
    params: {
      id: roleId,
    },
  });
};

const handleSave = async () => {
  const isConfirmed = await confirm({
    title: isCreateMode.value ? 'Create Role' : 'Save Changes',
    message: isCreateMode.value
      ? 'Are you sure you want to create this role?'
      : 'Are you sure you want to save these changes?',
    confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',
    type: 'is-success',
  });

  if (!isConfirmed) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      const response = await api.post<DefaultResponse<Role>>(
        '/api/hcadmin/roles',
        form
      );

      const newRoleId = response.data.id;

      if (newRoleId) {
        await api.post('/api/hcadmin/role-permissions', {
          roleId: newRoleId,
          permissionIds: form.permissionIds,
        });
      }

      notify({
        type: 'success',
        message: 'Role dan permissions created successfully.',
      });

      router.push({
        name: 'role-list',
      });
    } else {
      const roleId = route.params.id as string;

      await api.put(`/api/hcadmin/roles/${roleId}`, {
        name: form.name,
      });
      await api.put(`/api/hcadmin/role-permissions/${roleId}`, {
        // roleId: roleId,
        permissionIds: form.permissionIds,
      });

      notify({
        type: 'success',
        message: 'Role dan permissions updated successfully.',
      });

      router.push({
        name: 'role-detail',
        params: {
          id: roleId,
        },
      });
    }
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to save data role dan permissions.',
    });

    console.error(error);
  } finally {
    saving.value = false;
  }
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());
    return;
  }

  const roleId = route.params.id as string;

  if (roleId) {
    fetchRoleDetail(roleId);
  }
});
</script>
