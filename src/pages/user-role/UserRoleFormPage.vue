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
          color="link"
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
          @click="handleClone"
        >
          Clone
        </Button>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">Loading data...</button>
    </div>
    <UserRoleForm :form="form" :is-edit-mode="isEditMode"></UserRoleForm>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';
import UserRoleForm from '@/components/user-role/UserRoleForm.vue';

import type { DefaultResponse } from '@/types/response';
import { api } from '@/boot/axios';

import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';

import type { UserRole } from '@/components/user-role/user-role';

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const saving = ref(false);

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const isCreateMode = computed(() => {
  return route.name === 'user-role-create';
});

const isEditMode = computed(() => {
  return isCreateMode.value || route.name === 'user-role-edit';
});

const pageTitle = computed(() => {
  if (isCreateMode.value) {
    return 'Create User Role';
  }

  return isEditMode.value ? 'Edit User Role' : 'User Role Detail';
});

const createEmptyForm = (): UserRole => ({
  id: '',
  userId: '',
  roleId: '',
  roleIds: [],
});

const form = reactive<UserRole>(createEmptyForm());

const fetchUserRoleDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<UserRole>>(
      `/api/hcadmin/userroles/${id}`
    );

    Object.assign(form, response.data);

    form.roleIds = response.data.roles?.map((r) => r.id) ?? [];
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to load detail user role.',
    });

    console.error(error);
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

    if (!isConfirmed) {
      return;
    }

    await fetchUserRoleDetail(id);

    router.push({
      name: 'user-role-detail',
      params: {
        id,
      },
    });

    return;
  }

  router.push({
    name: 'user-role-edit',
    params: {
      id,
    },
  });
};

const handleSave = async () => {
  const isConfirmed = await confirm({
    title: isCreateMode.value ? 'Create User Role' : 'Save Changes',

    message: isCreateMode.value
      ? 'Are you sure you want to create this user role?'
      : 'Are you sure you want to save these changes?',

    confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',

    type: 'is-success',
  });

  if (!isConfirmed) {
    return;
  }

  saving.value = true;

  try {
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/userroles', form);

      notify({
        type: 'success',
        message: 'User role created successfully.',
      });

      router.push({
        name: 'user-role-list',
      });
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/userroles/${id}`, form);

      notify({
        type: 'success',
        message: 'User role updated successfully.',
      });

      router.push({
        name: 'user-role-detail',
        params: {
          id,
        },
      });
    }
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to save user role.',
    });

    console.error(error);
  } finally {
    saving.value = false;
  }
};

const handleClone = async () => {
  const isConfirmed = await confirm({
    title: 'Clone User Role',
    message: 'Are you sure you want to clone this user role?',
    confirmText: 'Yes, Clone',
    type: 'is-success',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    const payload = {
      userId: form.userId,
      roleId: form.roleId,
    };

    await api.post('/api/hcadmin/userroles', payload);

    notify({
      type: 'success',
      message: 'User role cloned successfully.',
    });

    router.push({
      name: 'user-role-list',
    });
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to clone user role.',
    });

    console.error(error);
  }
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchUserRoleDetail(id);
  }
});
</script>
