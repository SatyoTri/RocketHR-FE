import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import type { DefaultResponse } from '@/types/response';
import type { FamilyDto } from '@/components/employee/family/family';

type FamilyFormPageOptions = {
  createRouteName: string;
  editRouteName: string;
  listRouteName: string;
  familyIdParam?: string;
};

const getRouteValue = (value: string | string[] | undefined) => {
  if (typeof value === 'string') return value;
  return Array.isArray(value) ? value[0] ?? '' : '';
};

export const useFamilyFormPage = (options: FamilyFormPageOptions) => {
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
  const familyId = () =>
    getRouteValue(
      route.params[options.familyIdParam ?? 'id'] as
        | string
        | string[]
        | undefined
    );

  const pageTitle = computed(() => {
    if (isCreateMode.value) return 'Create Family';

    return isEditMode.value ? 'Edit Family' : 'Family Detail';
  });

  const formatDate = (timestamp: number | string | null) => {
    if (!timestamp) return '';

    return new Date(timestamp).toISOString().split('T')[0];
  };

  const createEmptyForm = (): FamilyDto => ({
    id: '',
    employeeId: route.params.id ? String(route.params.id) : '',
    name: null,
    relationship: undefined,
    gender: undefined,
    birthDate: null,
    birthPlace: null,
    maritalStatus: undefined,
    marriedDate: null,
    dependentNo: 0,
    isCovered: null,
    aliveStatus: undefined,
    deceaseDate: null,
    nationality: undefined,
    bloodType: null,
    occupation: null,
    nik: null,
    familyCardNo: null,
    address: null,
    city: null,
    zipCode: null,
    phone: null,
    email: null,

    // Field Baru
    childOrder: null,
    medicalStatus: null,
    lastEducation: null,
    divorceDate: null,
    remark: null,
    npwpNo: null,
    passportNo: null,
    faskesTingkatSatu: null,
    faskesDokterGigi: null,
  });

  const form = reactive<FamilyDto>(createEmptyForm());

  const fetchFamilyDetail = async (familyId: string) => {
    loading.value = true;

    try {
      const response = await api.get<DefaultResponse<FamilyDto>>(
        `/api/hcadmin/families/${familyId}`
      );

      Object.assign(form, {
        ...response.data,
        birthDate: formatDate(
          response.data.birthDate as number | string | null
        ),
        marriedDate: formatDate(
          response.data.marriedDate as number | string | null
        ),
        deceaseDate: formatDate(
          response.data.deceaseDate as number | string | null
        ),
      });
    } catch (error) {
      notify({
        type: 'error',
        message: 'Failed to load family details. Please try again.',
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
    const currentFamilyId = familyId();

    if (!currentFamilyId) return;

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

      void fetchFamilyDetail(currentFamilyId);
      router.back();
    } else {
      router.push({
        name: options.editRouteName,
        params: route.params,
      });
    }
  };

  const handleSave = async () => {
    const isConfirmed = await confirm({
      title: isCreateMode.value ? 'Create Family' : 'Save Changes',
      message: isCreateMode.value
        ? 'Are you sure you want to create this new family record?'
        : 'Are you sure you want to save these changes?',
      confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',
      type: 'is-success',
    });

    if (!isConfirmed) return;

    saving.value = true;

    try {
      if (isCreateMode.value) {
        await api.post('/api/hcadmin/families', form);

        notify({
          type: 'success',
          message: 'Family data created successfully!',
        });

        if (form.employeeId) {
          router.back();
        } else {
          router.push({
            name: options.listRouteName,
          });
        }
      } else {
        await api.put(`/api/hcadmin/families/${familyId()}`, form);

        notify({
          type: 'success',
          message: 'Changes saved successfully!',
        });

        router.back();
      }
    } catch (error) {
      notify({
        type: 'error',
        message: 'Failed to save family data. Please check your input.',
      });

      console.error('Failed to save family data', error);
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
      ...(options.familyIdParam && route.params.id
        ? { params: { id: String(route.params.id) } }
        : {}),
      state: {
        clonedData: JSON.stringify({ ...form }),
      },
    });
  };

  const handleDelete = async (row: FamilyDto) => {
    const isConfirmed = await confirm({
      title: 'Delete Family Record',
      message: `Are you sure you want to delete this family record?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/families/${route.params.id}`);
      notify({ type: 'success', message: 'Family data deleted successfully.' });
      router.back();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Failed to delete family data.',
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

    const currentFamilyId = familyId();

    if (currentFamilyId) {
      void fetchFamilyDetail(currentFamilyId);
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
