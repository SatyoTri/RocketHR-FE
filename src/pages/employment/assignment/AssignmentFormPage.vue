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
            permission="employment.assignment.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode"
            color="danger"
            light
            size="small"
            icon-left="fas fa-trash"
            data-testid="btn-delete"
            permission="employment.assignment.view"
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
            form="assignment-form"
            :permission="
              isCreateMode
                ? 'employment.assignment.create'
                : 'employment.assignment.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            @click="handleClone"
            permission="employment.assignment.clone"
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

    <AssignmentForm
      v-else
      id="assignment-form"
      @submit="handleSave"
      :form="form"
      :isEditMode="isEditMode"
      :isCreateMode="isCreateMode"
      :isLocked="isLocked"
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

import type { Assignment } from '@/components/employment/assignment/assignment';
import type { Employment } from '@/components/employment/employment';
import AssignmentForm from '@/components/employment/assignment/AssignmentForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);
const isLocked = ref(false);

const isCreateMode = computed(
  () =>
    route.name === 'assignment-create' ||
    route.name === 'employment-assignment-create'
);

const isEditMode = computed(
  () =>
    isCreateMode.value ||
    route.name === 'assignment-edit' ||
    route.name === 'employment-assignment-edit'
);

const isEmploymentDetailMode = computed(
  () =>
    route.name === 'employment-assignment-create' ||
    route.name === 'employment-assignment-detail' ||
    route.name === 'employment-assignment-edit'
);

const assignmentId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.assignmentId as string | undefined)
    : (route.params.id as string | undefined)
);

const employmentId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.id as string | undefined)
    : undefined
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Assignment';
  return isEditMode.value ? 'Edit Assignment' : 'Assignment Detail';
});

const createEmptyForm = (): Assignment => ({
  id: '',
  companyId: undefined,
  positionId: undefined,
  gradeId: undefined,
  startDate: undefined,
  endDate: undefined,
  locationId: undefined,
  homeBaseId: undefined,
  companyOfficeId: undefined,
  type: undefined,
  status: undefined,
  employeeStatus: undefined,
  name: undefined,
  employmentId: undefined,
  employmentDirectToId: undefined,
  employmentIndirectToId: undefined,
  primaryFlag: false,
  attendanceGroupId: undefined,
  programType: undefined,
  endPeriod: undefined,
  payrollNameExtId: undefined,
  payrollPeriodId: undefined,
  letterNumber: undefined,
  batchProgram: undefined,
  actionType: undefined,
  remark: undefined,
  soNonSelling: false,
  soAccountMaintenance: false,
  isPrimary: false,
  isMutation: false,
});

const form = reactive<Assignment>(createEmptyForm());

const fetchDetail = async (id: string): Promise<boolean> => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<Assignment>>(
      `/api/hcadmin/assignments/${id}`
    );

    Object.assign(form, response.data);
    return true;
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Assignment.',
    });
    return false;
  } finally {
    loading.value = false;
  }
};

const fetchEmploymentName = async (employmentId: string) => {
  form.employmentId = employmentId;

  try {
    const response = await api.get<DefaultResponse<Employment>>(
      `/api/hcadmin/employments/${employmentId}`
    );

    form.employment = response.data;
  } catch (error: any) {
    console.error('Failed to fetch employment name', error);
    notify({
      type: 'error',
      message: error.message || 'Failed to load employment data.',
    });
  }
};

const toggleEditMode = async () => {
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

    const id = assignmentId.value;
    if (!id) {
      notify({
        type: 'error',
        message: 'Assignment ID is required to discard changes.',
      });
      return;
    }

    if (!(await fetchDetail(id))) return;

    if (isEmploymentDetailMode.value && employmentId.value) {
      router.push({
        name: 'employment-assignment-detail',
        params: { id: employmentId.value, assignmentId: id },
      });
    } else {
      router.push({
        name: 'assignment-detail',
        params: { id },
      });
    }
  } else {
    router.push({
      name: isEmploymentDetailMode.value
        ? 'employment-assignment-edit'
        : 'assignment-edit',
      params: isEmploymentDetailMode.value
        ? {
            id: employmentId.value,
            assignmentId: assignmentId.value,
          }
        : { id: assignmentId.value },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Assignment' : 'Save Changes',
    message: isCreateMode.value ? 'Create this Assignment?' : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const payload = { ...form };
    delete payload.id;
    delete payload.company;
    delete payload.position;
    delete payload.grade;
    delete payload.location;
    delete payload.homeBase;
    delete payload.companyOffice;
    delete payload.attendanceGroup;
    delete payload.employment;
    delete payload.employmentDirectTo;
    delete payload.employmentIndirectTo;
    delete payload.payrollPeriod;
    delete payload.createdDate;
    delete payload.createdBy;
    delete payload.modifiedDate;
    delete payload.modifiedBy;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/assignments', payload);

      notify({
        type: 'success',
        message: 'Assignment created successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-assignment',
          params: { id: employmentId.value },
        });
      } else {
        router.push({
          name: 'assignment',
        });
      }
    } else {
      const idParam = assignmentId.value;
      if (!idParam) {
        throw new Error('Assignment ID is required to update.');
      }

      await api.put(`/api/hcadmin/assignments/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-assignment-detail',
          params: { id: employmentId.value, assignmentId: idParam },
        });
      } else {
        router.push({
          name: 'assignment-detail',
          params: { id: idParam },
        });
      }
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
    id: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: isEmploymentDetailMode.value
      ? 'employment-assignment-create'
      : 'assignment-create',
    ...(isEmploymentDetailMode.value && employmentId.value
      ? { params: { id: employmentId.value } }
      : {}),
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

const handleDelete = async () => {
  const idParam = assignmentId.value;
  if (!idParam) return;

  const isConfirmed = await confirm({
    title: 'Delete Assignment',
    message: `Are you sure you want to delete this Assignment record?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    await api.delete(`/api/hcadmin/assignments/${idParam}`);

    notify({
      type: 'success',
      message: 'Assignment deleted successfully.',
    });

    if (isEmploymentDetailMode.value && employmentId.value) {
      router.push({
        name: 'employment-assignment',
        params: { id: employmentId.value },
      });
    } else {
      router.push({
        name: 'assignment',
      });
    }
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Failed to delete Assignment';
    notify({
      type: 'error',
      message,
    });
    console.error(error);
  }
};

onMounted(async () => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    // Mengecek apakah terdapat id di params untuk mode create dari profil employment
    if (route.params.id) {
      isLocked.value = true;
      await fetchEmploymentName(route.params.id as string);
    }

    const cloned = history.state?.clonedData;
    if (cloned) {
      Object.assign(form, JSON.parse(cloned));
      form.id = '';
    }
    return;
  }
  if (assignmentId.value) {
    await fetchDetail(assignmentId.value);
  }
});

defineExpose({
  actions: {
    edit: {
      visible: true,
      permission: 'employment.assignment.edit',
      execute: toggleEditMode,
    },
    save: {
      visible: true,
      permission: 'employment.assignment.edit',
      execute: handleSave,
    },
    clone: {
      visible: true,
      permission: 'employment.assignment.clone',
      detailOnly: true,
      execute: handleClone,
    },
    delete: {
      visible: true,
      permission: 'employment.assignment.delete',
      execute: handleDelete,
    },
  },
});
</script>
