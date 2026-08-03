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
    name: '',
    relationship: undefined,
    gender: undefined,
    birthDate: '',
    birthPlace: '',
    maritalStatus: undefined,
    marriedDate: '',
    dependentNo: 0,
    isCovered: '',
    aliveStatus: undefined,
    deceaseDate: '',
    nationality: undefined,
    bloodType: '',
    occupation: '',
    nik: '',
    familyCardNo: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
    email: '',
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
        message: 'Gagal memuat detail keluarga. Silakan coba lagi.',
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
      console.error('Gagal memuat nama employee', error);
    }
  };

  const toggleEditMode = async () => {
    const familyId = route.params.id as string | undefined;

    if (!familyId) return;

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

      void fetchFamilyDetail(familyId);
      router.back();
    } else {
      router.push({
        name: options.editRouteName,
        params: { id: familyId },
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
          message: 'Data keluarga berhasil dibuat!',
        });

        if (form.employeeId) {
          router.push({
            name: options.listRouteName,
            params: { id: form.employeeId },
          });
        } else {
          router.push({
            name: options.listRouteName,
          });
        }
      } else {
        const familyId = route.params.id as string;

        await api.put(`/api/hcadmin/families/${familyId}`, form);

        notify({
          type: 'success',
          message: 'Perubahan berhasil disimpan!',
        });

        router.back();
      }
    } catch (error) {
      notify({
        type: 'error',
        message: 'Gagal menyimpan data keluarga. Periksa kembali input Anda.',
      });

      console.error('Gagal menyimpan data keluarga', error);
    } finally {
      saving.value = false;
    }
  };

  const handleClone = () => {
    notify({
      type: 'info',
      message: 'Membuka form pembuatan dengan data yang disalin...',
    });

    router.push({
      name: options.createRouteName,
      state: {
        clonedData: JSON.stringify({ ...form }),
      },
    });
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

    const familyId = route.params.id as string | undefined;

    if (familyId) {
      void fetchFamilyDetail(familyId);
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
    toggleEditMode,
    handleSave,
    handleClone,
  };
};
