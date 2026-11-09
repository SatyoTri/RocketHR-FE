import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import type { DefaultResponse } from '@/types/response';
import type { TrainingDto } from '@/components/employee/training/training';

type TrainingFormPageOptions = {
  createRouteName: string;
  editRouteName: string;
  listRouteName: string;
  trainingIdParam?: string;
};

const getRouteValue = (value: string | string[] | undefined) => {
  if (typeof value === 'string') return value;
  return Array.isArray(value) ? value[0] ?? '' : '';
};

export const useTrainingFormPage = (options: TrainingFormPageOptions) => {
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
  const trainingId = () =>
    getRouteValue(
      route.params[options.trainingIdParam ?? 'id'] as
        | string
        | string[]
        | undefined
    );

  const pageTitle = computed(() => {
    if (isCreateMode.value) return 'Create Training';
    return isEditMode.value ? 'Edit Training' : 'Training Detail';
  });

  const createEmptyForm = (): TrainingDto => ({
    id: '',
    employeeId: route.params.id ? String(route.params.id) : '',
    employeeName: null,
    trainingCourse: null,
    trainingInstitution: null,
    startDate: null,
    endDate: null,
    createdDate: null,
    modifiedDate: null,
  });

  const form = reactive<TrainingDto>(createEmptyForm());

  const fetchTrainingDetail = async (id: string) => {
    loading.value = true;

    try {
      const response = await api.get<DefaultResponse<TrainingDto>>(
        `/api/hcadmin/trainings/${id}`
      );
      Object.assign(form, response.data);
    } catch (error) {
      notify({
        type: 'error',
        message: 'Failed to load training details. Please try again.',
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
      console.error('Failed to load employee', error);
    }
  };

  const toggleEditMode = async () => {
    const id = trainingId();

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

      void fetchTrainingDetail(id);
      router.back();
    } else {
      router.push({ name: options.editRouteName, params: route.params });
    }
  };

  const handleSave = async () => {
    const isConfirmed = await confirm({
      title: isCreateMode.value ? 'Create Training' : 'Save Changes',
      message: isCreateMode.value
        ? 'Are you sure you want to create this new training record?'
        : 'Are you sure you want to save these changes?',
      confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',
      type: 'is-success',
    });

    if (!isConfirmed) return;

    saving.value = true;

    try {
      if (isCreateMode.value) {
        await api.post('/api/hcadmin/trainings', form);
        notify({
          type: 'success',
          message: 'Training data created successfully!',
        });

        if (form.employeeId) {
          router.back();
        } else {
          router.push({ name: options.listRouteName });
        }
      } else {
        const id = trainingId();
        await api.put(`/api/hcadmin/trainings/${id}`, form);
        notify({ type: 'success', message: 'Changes saved successfully!' });
        router.back();
      }
    } catch (error) {
      notify({
        type: 'error',
        message: 'Failed to save training data. Please check your input.',
      });
      console.error('Failed to save training', error);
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
      ...(options.trainingIdParam && route.params.id
        ? { params: { id: String(route.params.id) } }
        : {}),
      state: { clonedData: JSON.stringify({ ...form }) },
    });
  };
  const handleDelete = async (row: TrainingDto) => {
    const isConfirmed = await confirm({
      title: 'Delete Training',
      message: `Are you sure you want to delete this training record?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/trainings/${route.params.id}`);
      notify({
        type: 'success',
        message: 'Training data deleted successfully.',
      });
      router.back();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Failed to delete training data.',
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

    const id = trainingId();
    if (id) {
      void fetchTrainingDetail(id);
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
