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
            permission="employment.assignment-request.edit"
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
            permission="employment.assignment-request.view"
            @click="handleDelete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            size="small"
            type="submit"
            form="assignment-request-form"
            :loading="saving"
            :permission="
              isCreateMode
                ? 'employment.assignment-request.create'
                : 'employment.assignment-request.edit'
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
            permission="employment.assignment-request.clone"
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

    <AssignmentRequestForm
      v-else
      id="assignment-request-form"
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
import type { Employment } from '@/components/employment/employment';
import AssignmentRequestForm from '@/components/employment/assignment/request/AssignmentRequestForm.vue';
import { AssignmentRequest } from '@/components/employment/assignment/request/assignmet-request';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);
const isLocked = ref(false);

const isCreateMode = computed(
  () =>
    route.name === 'assignment-request-create' ||
    route.name === 'employment-assignment-request-create'
);

const isEditMode = computed(
  () =>
    isCreateMode.value ||
    route.name === 'assignment-request-edit' ||
    route.name === 'employment-assignment-request-edit'
);

const isEmploymentDetailMode = computed(
  () =>
    route.name === 'employment-assignment-request-create' ||
    route.name === 'employment-assignment-request-detail' ||
    route.name === 'employment-assignment-request-edit'
);

const assignmentRequestId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.assignmentRequestId as string | undefined)
    : (route.params.id as string | undefined)
);

const employmentId = computed(() =>
  isEmploymentDetailMode.value
    ? (route.params.id as string | undefined)
    : undefined
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Assignment Request';
  return isEditMode.value
    ? 'Edit Assignment Request'
    : 'Assignment Request Detail';
});

const createEmptyForm = (): AssignmentRequest => ({
  id: '',
  companyId: undefined,
  payrollNameExtId: undefined,
  requestNo: undefined,
  requestDate: undefined,
  remark: undefined,
  actionRequest: undefined,
  employmentId: undefined,
  assignmentId: undefined,
  name: undefined,
  needSync: true,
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
  employmentIndirectToId: undefined,
  employmentDirectToId: undefined,
  primaryFlag: false,
  attendanceGroupId: undefined,
  programType: undefined,
  batchProgram: undefined,
  endPeriod: undefined,
  chgMutationType: undefined,
  chgResignCode: undefined,
  chgResignReason: undefined,
  chgPositionId: undefined,
  chgGradeId: undefined,
  chgStartDate: undefined,
  chgEndDate: undefined,
  chgLocationId: undefined,
  chgHomeBaseId: undefined,
  chgCompanyOfficeId: undefined,
  chgType: undefined,
  chgStatus: undefined,
  chgEmployeeStatus: undefined,
  chgEmploymentDirectToId: undefined,
  chgPrimaryFlag: false,
  chgAttendanceGroupId: undefined,
  chgProgramType: undefined,
  chgBatchProgram: undefined,
  chgEndPeriod: undefined,
  chgCompanyId: undefined,
  chgEmploymentIndirectToId: undefined,
  chgPayrollNameExtId: undefined,
  chgSubtituteFor: undefined,
  mpp: undefined,
  mpe: undefined,
  mppDiff: undefined,
  mppPending: undefined,
  mppId: undefined,
  isBypassApproval: false,
  letterNumber: undefined,

  // Previous & New Assignment Information
  previousAssignment: undefined,
  newAssignment: undefined,
  previousPosition: undefined,
  newPosition: undefined,
  previousWorkUnit: undefined,
  newWorkUnit: undefined,
  previousDivisionRegion: undefined,
  newDivisionRegion: undefined,
  previousJobGrade: undefined,
  newJobGrade: undefined,
  previousDirectSupervisor: undefined,
  newDirectSupervisor: undefined,
  previousWorkingUnit: undefined,
  newWorkingUnit: undefined,
  previousAssignmentStatus: undefined,
  newAssignmentStatus: undefined,
  previousEmploymentStatus: undefined,
  newEmploymentStatus: undefined,
  previousHomebase: undefined,
  newHomebase: undefined,
  previousCompanyOffice: undefined,
  newCompanyOffice: undefined,
});

const form = reactive<AssignmentRequest>(createEmptyForm());

const fetchDetail = async (id: string): Promise<boolean> => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<AssignmentRequest>>(
      `/api/hcadmin/assignment-requests/${id}`
    );

    Object.assign(form, response.data);
    return true;
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Assignment Request.',
    });
    return false;
  } finally {
    loading.value = false;
  }
};

const fetchEmploymentName = async (empId: string) => {
  form.employmentId = empId;

  try {
    const response = await api.get<DefaultResponse<Employment>>(
      `/api/hcadmin/employments/${empId}`
    );

    form.employment = response.data;
  } catch (error) {
    console.error('Failed to fetch employment name', error);
    notify({
      type: 'error',
      message: 'Failed to load employment data.',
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

    const id = assignmentRequestId.value;
    if (!id) {
      notify({
        type: 'error',
        message: 'Assignment Request ID is required to discard changes.',
      });
      return;
    }

    if (!(await fetchDetail(id))) return;

    if (isEmploymentDetailMode.value && employmentId.value) {
      router.push({
        name: 'employment-assignment-request-detail',
        params: { id: employmentId.value, assignmentRequestId: id },
      });
    } else {
      router.push({
        name: 'assignment-request-detail',
        params: { id },
      });
    }
  } else {
    router.push({
      name: isEmploymentDetailMode.value
        ? 'employment-assignment-request-edit'
        : 'assignment-request-edit',
      params: isEmploymentDetailMode.value
        ? {
            id: employmentId.value,
            assignmentRequestId: assignmentRequestId.value,
          }
        : { id: assignmentRequestId.value },
    });
  }
};

const handleDelete = async () => {
  const idParam = assignmentRequestId.value;
  if (!idParam) return;

  const ok = await confirm({
    title: 'Delete Assignment Request',
    message: `Are you sure you want to delete Assignment Request "${
      form.requestNo || idParam
    }"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!ok) return;

  saving.value = true;

  try {
    await api.delete(`/api/hcadmin/assignment-requests/${idParam}`);

    notify({
      type: 'success',
      message: 'Assignment Request deleted successfully.',
    });

    if (isEmploymentDetailMode.value && employmentId.value) {
      router.push({
        name: 'employment-assignment-request',
        params: { id: employmentId.value },
      });
    } else {
      router.push({
        name: 'assignment-request',
      });
    }
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to delete Assignment Request.',
    });
    console.error(e);
  } finally {
    saving.value = false;
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Assignment Request' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this Assignment Request?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const payload: Partial<AssignmentRequest> = { ...form };
    delete payload.id;
    delete payload.position;
    delete payload.grade;
    delete payload.location;
    delete payload.homeBase;
    delete payload.companyOffice;
    delete payload.attendanceGroup;
    delete payload.employment;
    delete payload.employmentDirectTo;
    delete payload.employmentIndirectTo;
    delete payload.chgPosition;
    delete payload.chgGrade;
    delete payload.chgLocation;
    delete payload.chgHomeBase;
    delete payload.chgCompanyOffice;
    delete payload.chgEmploymentDirectTo;
    delete payload.chgAttendanceGroup;
    delete payload.createdDate;
    delete payload.createdBy;
    delete payload.modifiedDate;
    delete payload.modifiedBy;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/assignment-requests', payload);

      notify({
        type: 'success',
        message: 'Assignment Request created successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-assignment-request',
          params: { id: employmentId.value },
        });
      } else {
        router.push({
          name: 'assignment-request',
        });
      }
    } else {
      const idParam = assignmentRequestId.value;
      if (!idParam) {
        throw new Error('Assignment Request ID is required to update.');
      }

      await api.put(`/api/hcadmin/assignment-requests/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      if (isEmploymentDetailMode.value && employmentId.value) {
        router.push({
          name: 'employment-assignment-request-detail',
          params: { id: employmentId.value, assignmentRequestId: idParam },
        });
      } else {
        router.push({
          name: 'assignment-request-detail',
          params: { id: idParam },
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
    id: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: isEmploymentDetailMode.value
      ? 'employment-assignment-request-create'
      : 'assignment-request-create',
    ...(isEmploymentDetailMode.value && employmentId.value
      ? { params: { id: employmentId.value } }
      : {}),
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

onMounted(async () => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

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

  if (assignmentRequestId.value) {
    await fetchDetail(assignmentRequestId.value);
  }
});

defineExpose({
  actions: {
    edit: {
      visible: true,
      permission: 'employment.assignment-request.edit',
      execute: toggleEditMode,
    },
    save: {
      visible: true,
      permission: 'employment.assignment-request.edit',
      execute: handleSave,
    },
    clone: {
      visible: true,
      permission: 'employment.assignment-request.clone',
      detailOnly: true,
      execute: handleClone,
    },
    delete: {
      visible: true,
      permission: 'employment.assignment-request.delete',
      execute: handleDelete,
    },
  },
});
</script>
