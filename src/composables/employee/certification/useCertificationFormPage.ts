import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import type { DefaultResponse } from '@/types/response';
import type { CertificationDto } from '@/components/employee/certification/certification';
import { getApiErrorMessage } from '@/utils/api-error';

type CertificationFormPageOptions = {
  createRouteName: string;
  editRouteName: string;
  listRouteName: string;
  certificationIdParam?: string;
};

const getRouteValue = (value: string | string[] | undefined) => {
  if (typeof value === 'string') return value;
  return Array.isArray(value) ? value[0] ?? '' : '';
};

export const useCertificationFormPage = (
  options: CertificationFormPageOptions
) => {
  const route = useRoute();
  const router = useRouter();
  const loading = ref(false);
  const saving = ref(false);
  const isLocked = ref(false);
  const certificationFile = ref<File | null>(null);

  const { confirm } = useConfirmDialog();
  const { notify } = useNotify();

  const isCreateMode = computed(() => route.name === options.createRouteName);
  const isEditMode = computed(
    () => isCreateMode.value || route.name === options.editRouteName
  );
  const certificationId = () =>
    getRouteValue(
      route.params[options.certificationIdParam ?? 'id'] as
        | string
        | string[]
        | undefined
    );

  const pageTitle = computed(() => {
    if (isCreateMode.value) return 'Create Certification';
    return isEditMode.value ? 'Edit Certification' : 'Certification Detail';
  });

  const createEmptyForm = (): CertificationDto => ({
    id: '',
    employeeId: route.params.id ? String(route.params.id) : '',
    employeeName: '',
    username: '',
    name: '',
    date: '',
    description: '',
    filePath: '',
    expired: '',
    no: '',
    type: '',
    principle: '',
    createdDate: '',
    modifiedDate: '',
  });

  const form = reactive<CertificationDto>(createEmptyForm());

  const fetchCertificationDetail = async (id: string) => {
    loading.value = true;

    try {
      const response = await api.get<DefaultResponse<CertificationDto>>(
        `/api/hcadmin/certifications/${id}`
      );
      Object.assign(form, response.data);
    } catch (error) {
      notify({
        type: 'error',
        message: 'Failed to load certification details. Please try again.',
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
    const id = certificationId();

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

      certificationFile.value = null;
      void fetchCertificationDetail(id);
      router.back();
    } else {
      router.push({ name: options.editRouteName, params: route.params });
    }
  };

  const handleSave = async () => {
    const isConfirmed = await confirm({
      title: isCreateMode.value ? 'Create Certification' : 'Save Changes',
      message: isCreateMode.value
        ? 'Are you sure you want to create this new certification record?'
        : 'Are you sure you want to save these changes?',
      confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',
      type: 'is-success',
    });

    if (!isConfirmed) return;

    saving.value = true;

    try {
      const file = certificationFile.value;
      const savedCertificationId = certificationId();

      // 1. Buat FormData untuk menggabungkan JSON Part dan File Part
      const formData = new FormData();

      // Part 'data': JSON DTO dibungkus sebagai Blob application/json
      formData.append(
        'data',
        new Blob([JSON.stringify(form)], { type: 'application/json' })
      );

      // Part 'file': File opsional
      if (file) {
        formData.append('file', file);
      }

      // 2. Cukup 1x Hit Request ke Backend
      if (isCreateMode.value) {
        await api.post('/api/hcadmin/certifications', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        await api.put(
          `/api/hcadmin/certifications/${savedCertificationId}`,
          formData,
          {
            headers: { 'Content-Type': 'multipart/form-data' },
          }
        );
      }

      notify({
        type: 'success',
        message: isCreateMode.value
          ? 'Certification data created successfully!'
          : 'Changes saved successfully!',
      });

      if (isCreateMode.value && !form.employeeId) {
        router.push({ name: options.listRouteName });
      } else {
        router.back();
      }
    } catch (error: unknown) {
      notify({
        type: 'error',
        message:
          getApiErrorMessage(error) ||
          'Failed to save certification data. Please check your input.',
      });
      console.error('Failed to save certification', error);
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
      ...(options.certificationIdParam && route.params.id
        ? { params: { id: String(route.params.id) } }
        : {}),
      state: { clonedData: JSON.stringify({ ...form }) },
    });
  };

  const handleDelete = async (row: CertificationDto) => {
    const isConfirmed = await confirm({
      title: 'Delete Certification',
      message: `Are you sure you want to delete this certification record?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/certifications/${route.params.id}`);
      notify({
        type: 'success',
        message: 'Certification data deleted successfully.',
      });
      router.back();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Failed to delete certification data.',
      });
      console.error(error);
    }
  };

  const setCertificationFile = (file: File | null) => {
    certificationFile.value = file;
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

    const id = certificationId();
    if (id) {
      void fetchCertificationDetail(id);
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
    setCertificationFile,
    toggleEditMode,
    handleSave,
    handleClone,
    handleDelete,
  };
};
