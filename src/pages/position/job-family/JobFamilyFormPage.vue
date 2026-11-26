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
            permission="position.job-family.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode && !isEditMode"
            color="secondary"
            size="small"
            data-testid="btn-delete"
            permission="position.job-family.delete"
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
            form="job-family-form"
            :permission="
              isCreateMode
                ? 'position.job-family.create'
                : 'position.job-family.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            @click="handleClone"
            permission="position.job-family.clone"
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
      <JobFamilyForm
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

        <JobTitleTable :search-keyword="''" :job-family-id="form.id" />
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

import { JobFamily } from '@/components/position/job-family/job-family';
import JobFamilyForm from '@/components/position/job-family/JobFamilyForm.vue';
import JobTitleTable from '@/components/position/job-title/JobTitleTable.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'job-family-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'job-family-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Job Family';
  return isEditMode.value ? 'Edit Job Family' : 'Job Family Detail';
});

const goCreateJobTitle = () => {
  router.push({
    name: 'job-title-create',
    query: {
      jobFamilyId: form.id,
    },
  });
};

const createEmptyForm = (): JobFamily => ({
  id: null,
  name: null,
  description: null,
});

const form = reactive<JobFamily>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<JobFamily>>(
      `/api/hcadmin/job-families/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Job Family data.',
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
      name: 'job-family-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Job Family' : 'Save Changes',
    message: isCreateMode.value ? 'Create this Job Family?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    if (isCreateMode.value) {
      await api.post('/api/hcadmin/job-families', form);

      notify({
        type: 'success',
        message: 'Job Family created successfully.',
      });

      router.push({
        name: 'job-family',
      });
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/job-families/${id}`, form);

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
        'Failed to save Job Family data.',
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
    name: 'job-family-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const isConfirmed = await confirm({
    title: 'Delete Job Family',
    message: `Are you sure you want to delete Job Family "${form.name ?? ''}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/job-families/${route.params.id}`);

    notify({
      type: 'success',
      message: 'Job Family deleted successfully.',
    });

    router.push({ name: 'job-family' });
  } catch (error: any) {
    notify({
      type: 'error',
      message:
        error?.response?.data?.message ||
        error?.message ||
        'Failed to delete Job Family.',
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
        console.error('Failed to parse cloned Job Family data', error);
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
      permission: 'position.job-family.edit',
      execute: toggleEditMode,
    },
    save: {
      visible: true,
      permission: 'position.job-family.edit',
      execute: handleSave,
    },
    clone: {
      visible: true,
      permission: 'position.job-family.clone',
      detailOnly: true,
      execute: handleClone,
    },
    delete: {
      visible: true,
      permission: 'position.job-family.delete',
      execute: handleDelete,
    },
  },
});
</script>
