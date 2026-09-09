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
            color="link"
            size="small"
            icon-left="fas fa-edit"
            @click="toggleEditMode"
            permission="employment.year-to-date-detail.edit"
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
            form="year-to-date-detail-form"
            :permission="
              isCreateMode
                ? 'employment.year-to-date-detail.create'
                : 'employment.year-to-date-detail.edit'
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
            permission="employment.year-to-date-detail.clone"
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
      <YearToDateDetailForm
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
import type { YearToDateDetail } from '@/components/employment/yeartodateheader/yeartodatedetail/year-to-date-detail';
import YearToDateDetailForm from '@/components/employment/yeartodateheader/yeartodatedetail/YearToDateDetailForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(
  () => route.name === 'year-to-date-detail-create'
);

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'year-to-date-detail-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Year To Date Detail';
  return isEditMode.value ? 'Edit Year To Date Detail' : 'Year To Date Detail';
});

const createEmptyForm = (): YearToDateDetail => ({
  id: '',
  idBackup: undefined,
  // name: undefined,
  payrollElementId: undefined,
  elementType: undefined,
  elementValueResult: undefined,
  isNet: false,
  remark: undefined,
  tax: undefined,
  sptComponentGroup: undefined,
  ytdHeaderId:
    (route.query.ytdHeaderId as string) ||
    (history.state?.defaultYtdHeaderId as string) ||
    undefined,
  extId: undefined,
  needSync: false,
  syncDate: undefined,
});

const form = reactive<YearToDateDetail>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<YearToDateDetail>>(
      `/api/hcadmin/year-to-date-details/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load Year To Date Detail data.',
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
      name: 'year-to-date-detail-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Year To Date Detail' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this year to date detail?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const {
      id,
      idBackup,
      name,
      createdDate,
      createdBy,
      modifiedDate,
      modifiedBy,
      uuid,
      ytdHeader,
      payrollElement,
      ...payload
    } = form;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/year-to-date-details', payload);

      notify({
        type: 'success',
        message: 'Year to date detail created successfully.',
      });

      router.back();
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/year-to-date-details/${idParam}`, payload);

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
    idBackup: null,
    name: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'year-to-date-detail-create',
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
      form.idBackup = undefined;
      form.name = undefined;
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
