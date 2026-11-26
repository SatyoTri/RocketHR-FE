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
            permission="position.job-title-group.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode && !isEditMode"
            color="secondary"
            size="small"
            data-testid="btn-delete"
            permission="position.job-title-group.delete"
            @click="handleDelete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="job-title-group-form"
            :permission="
              isCreateMode
                ? 'position.job-title-group.create'
                : 'position.job-title-group.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.job-title-group.clone"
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
      <JobTitleGroupForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        @submit="handleSave"
      />

      <div v-if="!isCreateMode && form.id" class="mt-6">
        <div class="level mb-4">
          <div class="level-left">
            <h2 class="title is-5 mb-0">Job Title List</h2>
          </div>

          <div class="level-right">
            <Button
              color="secondary"
              size="small"
              @click="goCreateJobTitle"
              permission="position.job-title.create"
            >
              Add Job Title
            </Button>
          </div>
        </div>

        <JobTitleTable :search-keyword="''" :job-title-group-id="form.id" />
        <HistoryTable
          v-if="!isEditMode && form.id"
          type="job_title"
          label="Job Title Group History"
          :entity-id="form.id"
          :show-divider="true"
          class="mt-3"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

import type { DefaultResponse } from '@/types/response';

import JobTitleGroupForm from '@/components/position/job-title-group/JobTitleGroupForm.vue';
import { JobTitleGroup } from '@/components/position/job-title-group/job-title-group';
import JobTitleTable from '@/components/position/job-title/JobTitleTable.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const goCreateJobTitle = () => {
  router.push({
    name: 'job-title-create',
    query: {
      jobTitleGroupId: form.id,
    },
  });
};

const isCreateMode = computed(() => route.name === 'job-title-group-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'job-title-group-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Job Title Group';
  return isEditMode.value ? 'Edit Job Title Group' : 'Job Title Group Detail';
});

const createEmptyForm = (): JobTitleGroup => ({
  id: null,
  name: null,
  description: null,
  recordType: 'Job Title Group',
});

const form = reactive<JobTitleGroup>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<JobTitleGroup>>(
      `/api/hcadmin/job-title-groups/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Job Title Group data.',
    });
    console.error(e);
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

    await fetchDetail(id);
    router.back();
  } else {
    router.push({
      name: 'job-title-group-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Job Title Group' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this Job Title Group?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      const { id, ...payload } = form;

      await api.post('/api/hcadmin/job-title-groups', payload);

      notify({
        type: 'success',
        message: 'Job Title Group created successfully.',
      });

      router.push({
        name: 'job-title-group',
      });
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/job-title-groups/${id}`, form);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      router.back();
    }
  } catch (e: any) {
    notify({
      type: 'error',
      message:
        e?.response?.data?.message ||
        e?.message ||
        'Failed to save Job Title Group data.',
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
    name: 'job-title-group-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Job Title Group',
    message: `Are you sure you want to delete Job Title Group "${
      form.name ?? ''
    }"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/job-title-groups/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Job Title Group deleted successfully.',
    });

    router.push({ name: 'job-title-group' });
  } catch (error: any) {
    notify({
      type: 'error',
      message:
        error?.response?.data?.message ||
        error?.message ||
        'Failed to delete Job Title Group.',
    });
    console.error(error);
  }
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const cloned = history.state?.clonedData;

    if (cloned) {
      try {
        Object.assign(form, JSON.parse(cloned));
        form.id = '';
      } catch (error) {
        console.error('Failed to parse cloned Job Title Group data', error);
      }
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});

watch(
  () => route.params.id,
  (id, previousId) => {
    if (typeof id === 'string' && id !== previousId && !isCreateMode.value) {
      fetchDetail(id);
    }
  }
);

defineExpose({
  actions: {
    edit: {
      visible: true,
      permission: 'position.job-title-group.edit',
      execute: toggleEditMode,
    },
    save: {
      visible: true,
      permission: 'position.job-title-group.edit',
      execute: handleSave,
    },
    clone: {
      visible: true,
      permission: 'position.job-title-group.clone',
      detailOnly: true,
      execute: handleClone,
    },
    delete: {
      visible: true,
      permission: 'position.job-title-group.delete',
      execute: handleDelete,
    },
  },
});
</script>
