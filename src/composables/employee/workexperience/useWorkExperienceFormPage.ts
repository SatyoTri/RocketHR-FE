import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import type { DefaultResponse } from '@/types/response';
import type { WorkExperienceDto } from '@/components/employee/workexperience/work-experience';
import { getApiErrorMessage } from '@/utils/api-error';

type WorkExperienceFormPageOptions = {
  createRouteName: string;
  editRouteName: string;
  listRouteName: string;
  workExperienceIdParam?: string;
};

const getRouteValue = (value: string | string[] | undefined) => {
  if (typeof value === 'string') return value;
  return Array.isArray(value) ? value[0] ?? '' : '';
};

export const useWorkExperienceFormPage = (
  options: WorkExperienceFormPageOptions
) => {
  const route = useRoute();
  const router = useRouter();
  const loading = ref(false);
  const saving = ref(false);
  const isLocked = ref(false);

  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const isCreateMode = computed(() => route.name === options.createRouteName);
  const isEditMode = computed(
    () => isCreateMode.value || route.name === options.editRouteName
  );
  const workExperienceId = () =>
    getRouteValue(
      route.params[options.workExperienceIdParam ?? 'id'] as
        | string
        | string[]
        | undefined
    );

  const pageTitle = computed(() => {
    if (isCreateMode.value) return 'Create Work Experience';
    return isEditMode.value ? 'Edit Work Experience' : 'Work Experience Detail';
  });

  const createEmptyForm = (): WorkExperienceDto => ({
    id: '',
    employeeId: route.params.id ? String(route.params.id) : '',
    employeeName: null,
    companyName: null,
    jobTittle: null,
    startYear: null,
    endYear: null,
    jobDescription: null,
    createdDate: null,
    modifiedDate: null,
    achievement: null,
    companyAddress: null,
    companyPhone: null,
    resignationReason: null,
    username: null,
    lastSalary: null,
    salaryType: null,
    startSalary: null,
  });

  const form = reactive<WorkExperienceDto>(createEmptyForm());

  const fetchWorkExperienceDetail = async (id: string) => {
    loading.value = true;

    try {
      const response = await api.get<DefaultResponse<WorkExperienceDto>>(
        `/api/hcadmin/workexperiences/${id}`
      );
      Object.assign(form, response.data);
    } catch (error) {
      notify({
        type: 'error',
        message: 'Failed to load work experience details. Please try again.',
      });
    } finally {
      loading.value = false;
    }
  };

  const fetchEmployeeName = async (employeeId: string) => {
    try {
      const response = await api.get<DefaultResponse<{ name: string }>>(
        `/api/hcadmin/employees/${employeeId}`
      );

      form.employeeName = response.data.name;
    } catch (error) {
      console.error('Failed to load nama employee', error);
    }
  };

  const toggleEditMode = async () => {
    const id = workExperienceId();

    if (!id) return;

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

      void fetchWorkExperienceDetail(id);
      router.back();
    } else {
      router.push({ name: options.editRouteName, params: route.params });
    }
  };

  const handleSave = async () => {
    const isConfirmed = await confirm({
      title: isCreateMode.value ? 'Create Work Experience' : 'Save Changes',
      message: isCreateMode.value
        ? 'Are you sure you want to create this new work experience record?'
        : 'Are you sure you want to save these changes?',
      confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',
      type: 'is-success',
    });

    if (!isConfirmed) return;

    saving.value = true;

    try {
      if (isCreateMode.value) {
        await api.post('/api/hcadmin/workexperiences', form);
        notify({
          type: 'success',
          message: 'Work experience data created successfully!',
        });

        if (form.employeeId) {
          router.back();
        } else {
          router.push({ name: options.listRouteName });
        }
      } else {
        const id = workExperienceId();
        await api.put(`/api/hcadmin/workexperiences/${id}`, form);
        notify({ type: 'success', message: 'Changes saved successfully!' });
        router.back();
      }
    } catch (error: unknown) {
      notify({
        type: 'error',
        message:
          getApiErrorMessage(error) ||
          'Failed to save work experience data. Please check your input.',
      });
      console.error('Failed to save work experience', error);
    } finally {
      saving.value = false;
    }
  };

  const handleClone = () => {
    notify({
      type: 'info',
      message: 'Opening creation form with copied data...',
    });

    router.push({
      name: options.createRouteName,
      ...(options.workExperienceIdParam && route.params.id
        ? { params: { id: String(route.params.id) } }
        : {}),
      state: { clonedData: JSON.stringify({ ...form }) },
    });
  };

  const handleDelete = async (row: WorkExperienceDto) => {
    const isConfirmed = await confirm({
      title: 'Delete Work Experience',
      message: `Are you sure you want to delete this work experience record?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/workexperiences/${route.params.id}`);
      notify({
        type: 'success',
        message: 'Work experience data deleted successfully.',
      });
      router.back();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Failed to delete work experience data.',
      });
      console.error(error);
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

    const id = workExperienceId();
    if (id) {
      void fetchWorkExperienceDetail(id);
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
