import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import type { EducationDto } from '@/components/employee/education/education';
import type { ApiError, DefaultResponse } from '@/types/response';
import { getApiErrorMessage } from '@/utils/api-error';

type EducationFormPageOptions = {
  createRouteName: string;
  editRouteName: string;
  listRouteName: string;
  educationIdParam?: string;
};

const getRouteValue = (value: string | string[] | undefined) => {
  if (typeof value === 'string') {
    return value;
  }

  if (Array.isArray(value) && value.length > 0) {
    return value[0];
  }

  return '';
};

export const useEducationFormPage = (options: EducationFormPageOptions) => {
  const route = useRoute();
  const router = useRouter();
  const loading = ref(false);
  const saving = ref(false);

  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const isCreateMode = computed(() => route.name === options.createRouteName);

  const educationId = () => {
    const param = route.params[options.educationIdParam ?? 'id'];
    return getRouteValue(param as string | string[] | undefined);
  };

  const isEditMode = computed(
    () => isCreateMode.value || route.name === options.editRouteName
  );

  const isLocked = ref(false);

  const pageTitle = computed(() => {
    if (isCreateMode.value) {
      return 'Create Education';
    }

    return isEditMode.value ? 'Edit Education' : 'Education Detail';
  });

  const createEmptyForm = (): EducationDto => ({
    id: '',
    createdDate: null,
    modifiedDate: null,
    createdBy: null,
    modifiedBy: null,
    extId: null,
    uuid: null,
    employeeNo: 0,
    employeeId:
      getRouteValue(route.params.id as string | string[] | undefined) ||
      getRouteValue(route.query.employeeId as string | string[] | undefined) ||
      null,
    fullName: null,
    institutionName: null,
    educationType: null,
    faculty: null,
    major: null,
    country: null,
    stateOrProvince: null,
    city: null,
    startYear: null,
    startMonth: null,
    endYear: null,
    endMonth: null,
    gpaScale: null,
    gpa: null,
    skillAbility: null,
    specialization: null,
    certificationNo: null,
    certificateDate: null,
    desertationTitle: null,
    bdefault: 'false',
    syncDate: null,
    isDefault: false,
  });

  const form = reactive<EducationDto>(createEmptyForm());

  const formatDate = (timestamp: number | string | null) => {
    if (!timestamp) {
      return '';
    }

    return new Date(timestamp).toISOString().split('T')[0];
  };

  const fetchEducationDetail = async (educationId: string) => {
    loading.value = true;

    try {
      const response = await api.get<DefaultResponse<EducationDto>>(
        `/api/hcadmin/educations/${educationId}`
      );

      Object.assign(form, {
        ...response.data,
        certificateDate: formatDate(
          response.data.certificateDate as number | string | null
        ),
      });
    } catch (error) {
      notify({
        type: 'error',
        message: 'Failed to load education details. Please try again.',
      });
    } finally {
      loading.value = false;
    }
  };

  const toggleEditMode = async () => {
    const currentEducationId = educationId();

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

      if (currentEducationId) {
        void fetchEducationDetail(currentEducationId);
      }

      router.back();
    } else {
      if (currentEducationId) {
        router.push({
          name: options.editRouteName,
          params: route.params,
        });
      }
    }
  };

  const handleSave = async () => {
    const isConfirmed = await confirm({
      title: isCreateMode.value ? 'Create Education' : 'Save Changes',
      message: isCreateMode.value
        ? 'Are you sure you want to create this new education record?'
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
        await api.post<DefaultResponse<EducationDto>>(
          '/api/hcadmin/educations',
          form
        );
        notify({
          type: 'success',
          message: 'Education data created successfully!',
        });

        const targetParams = form.employeeId
          ? { id: form.employeeId }
          : undefined;

        router.push({
          name: options.listRouteName,
          ...(targetParams ? { params: targetParams } : {}),
        });
      } else {
        const currentEducationId = educationId();
        await api.put(`/api/hcadmin/educations/${currentEducationId}`, form);
        notify({ type: 'success', message: 'Changes saved successfully!' });

        router.back();
      }
    } catch (error: unknown) {
      notify({
        type: 'error',
        message: getApiErrorMessage(error) || 'Failed to save education data.',
      });
    } finally {
      saving.value = false;
    }
  };

  const handleDelete = async (row: EducationDto) => {
    const isConfirmed = await confirm({
      title: 'Delete Education Record',
      message: `Are you sure you want to delete education record for ${row.fullName}?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/educations/${route.params.id}`);

      notify({
        type: 'success',
        message: 'Data edukasi berhasil dihapus.',
      });
      router.back();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Gagal menghapus data edukasi.',
      });
      console.error(error);
    }
  };

  const handleClone = () => {
    const clonedData = {
      ...form,
    };

    notify({
      type: 'info',
      message: 'Opening creation form with copied data...',
    });

    router.push({
      name: options.createRouteName,
      state: { clonedData: JSON.stringify(clonedData) },
    });
  };

  const fetchEmployeeName = async (employeeId: string) => {
    try {
      const response = await api.get<DefaultResponse<{ name: string }>>(
        `/api/hcadmin/employees/${employeeId}`
      );
      form.fullName = response.data.name;
    } catch (error) {
      console.error('Failed to load nama employee', error);
    }
  };

  onMounted(async () => {
    if (isCreateMode.value) {
      Object.assign(form, createEmptyForm());
      if (route.params.id) {
        isLocked.value = true;
        await fetchEmployeeName(String(route.params.id));
      }
      return;
    }

    const currentEducationId = educationId();

    if (currentEducationId) {
      void fetchEducationDetail(currentEducationId);
    }
  });

  return {
    loading,
    saving,
    pageTitle,
    isCreateMode,
    isEditMode,
    isLocked,
    form,
    handleDelete,
    toggleEditMode,
    handleSave,
    handleClone,
  };
};
