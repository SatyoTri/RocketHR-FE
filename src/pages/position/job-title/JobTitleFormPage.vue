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
            permission="position.job-title.edit"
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
            form="job-title-form"
            :permission="
              isCreateMode
                ? 'position.job-title.create'
                : 'position.job-title.edit'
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
            permission="position.job-title.clone"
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

    <JobTitleForm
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

import JobTitleForm from '@/components/position/job-title/JobTitleForm.vue';
import type { JobTitleDto } from '@/components/position/job-title/JobTitle';

import type { JobTitleGroup } from '@/components/position/job-title-group/job-title-group';
import { JobFamily } from '@/components/position/job-family/job-family';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(
  () =>
    route.name === 'job-title-create' ||
    route.name === 'detail-job-title-create'
);

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'job-title-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Job Title';
  return isEditMode.value ? 'Edit Job Title' : 'Job Title Detail';
});

const createEmptyForm = (): JobTitleDto => ({
  id: null,
  name: null,
  startDate: null,
  endDate: null,
  description: null,
  flagIncentive: null,
  contractMonth: 0,
  criteriaPerformance: null,
  flagOvertime: false,
  jobFamilyId: null,
  jobTitleGroup: null,
  mainFunction: null,
  responsibility: null,

  submittedByPositionId: null,
  approvedByPositionId: null,
  letterNo: null,
  letterNoIi: null,
  revisionNo: null,
  jobNo: null,
  jobTitleParentId: null,
  organizationId: null,
  subordinateType: null,

  isSales: false,
  isField: false,

  toGradeId: null,
  fromGradeId: null,
  internalSide: null,
  internalInteractionActivity: null,
  internalFrequency: null,
  externalSide: null,
  externalInteractionActivity: null,
  externalFrequency: null,
  competence: null,
  education: null,
  workExperiences: null,
  code: null,
});
const form = reactive<JobTitleDto>(createEmptyForm());

const getQueryParams = () => {
  const query: Record<string, string> = {};

  if (route.query.jobTitleGroupId) {
    query.jobTitleGroupId = route.query.jobTitleGroupId as string;
  }

  if (route.query.jobFamilyId) {
    query.jobFamilyId = route.query.jobFamilyId as string;
  }

  return Object.keys(query).length > 0 ? query : undefined;
};

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<JobTitleDto>>(
      `/api/hcadmin/job-titles/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Job Title.',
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

    router.push({
      name: 'job-title-detail',
      params: { id },
      query: getQueryParams(),
    });
  } else {
    router.push({
      name: 'job-title-edit',
      params: { id },
      query: getQueryParams(),
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Job Title' : 'Save Changes',
    message: isCreateMode.value ? 'Create this Job Title?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const queryJobTitleGroupId = route.query.jobTitleGroupId as string;
    const queryJobFamilyId = route.query.jobFamilyId as string;

    if (isCreateMode.value) {
      const { id, ...payload } = form;

      await api.post('/api/hcadmin/job-titles', payload);

      notify({
        type: 'success',
        message: 'Job Title created successfully.',
      });

      if (queryJobTitleGroupId) {
        router.push({
          name: 'job-title-group-detail',
          params: { id: queryJobTitleGroupId },
        });
      } else if (queryJobFamilyId) {
        router.push({
          name: 'job-family-detail',
          params: { id: queryJobFamilyId },
        });
      } else {
        router.push({ name: 'job-title-group' });
      }
    } else {
      const id = route.params.id as string;

      await api.put(`/api/hcadmin/job-titles/${id}`, form);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      if (queryJobTitleGroupId) {
        router.push({
          name: 'job-title-group-detail',
          params: { id: queryJobTitleGroupId },
        });
      } else if (queryJobFamilyId) {
        router.push({
          name: 'job-family-detail',
          params: { id: queryJobFamilyId },
        });
      } else {
        router.push({
          name: 'job-title-detail',
          params: { id },
          query: getQueryParams(),
        });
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
    id: '',
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'job-title-create',
    query: getQueryParams(),
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

onMounted(async () => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const cloned = history.state?.clonedData;

    const jobTitleGroupId = route.query.jobTitleGroupId as string;
    const jobFamilyId = route.query.jobFamilyId as string;

    if (jobTitleGroupId) {
      const response = await api.get<DefaultResponse<JobTitleGroup>>(
        `/api/hcadmin/job-title-groups/${jobTitleGroupId}`
      );

      form.jobTitleGroup = response.data.id;
      form.jobTitleGroupName = response.data.name;
    }

    if (jobFamilyId) {
      const response = await api.get<DefaultResponse<JobFamily>>(
        `/api/hcadmin/job-families/${jobFamilyId}`
      );

      form.jobFamilyId = response.data.id;
      form.jobFamilyName = response.data.name;
    }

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
