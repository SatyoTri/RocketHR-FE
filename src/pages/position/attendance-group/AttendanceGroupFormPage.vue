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
            permission="position.attendance-group.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="attendance-group-form"
            :permission="
              isCreateMode
                ? 'position.attendance-group.create'
                : 'position.attendance-group.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isCreateMode && !isEditMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="position.attendance-group.delete"
          >
            Delete
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.attendance-group.clone"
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
      <AttendanceGroupForm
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

import type { AttendanceGroup } from '@/components/position/attendance-group/attendance-group';
import AttendanceGroupForm from '@/components/position/attendance-group/AttendanceGroupForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'attendance-group-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'attendance-group-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Attendance Group';
  return isEditMode.value ? 'Edit Attendance Group' : 'Attendance Group Detail';
});

const createEmptyForm = (): AttendanceGroup => ({
  id: null,
  name: null,
  description: null,
});

const form = reactive<AttendanceGroup>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<AttendanceGroup>>(
      `/api/hcadmin/attendance-groups/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Attendance Group.',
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
      name: 'attendance-group-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Attendance Group' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this Attendance Group?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const payload = { ...form };
    delete payload.id;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/attendance-groups', payload);

      notify({
        type: 'success',
        message: 'Attendance Group created successfully.',
      });

      router.push({
        name: 'attendance-group',
      });
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/attendance-groups/${id}`, payload);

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
    id: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'attendance-group-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Attendance Group',
    message: `Are you sure you want to delete Attendance Group "${
      form.name ?? ''
    }"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/attendance-groups/${route.params.id}`);
    notify({
      type: 'success',
      message: 'Attendance Group deleted successfully.',
    });
    router.push({ name: 'attendance-group' });
  } catch (error: unknown) {
    notify({
      type: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Failed to delete Attendance Group.',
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
