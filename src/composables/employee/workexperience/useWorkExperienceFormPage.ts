import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import type { DefaultResponse } from '@/types/response';
import type { WorkExperienceDto } from '@/components/employee/workexperience/work-experience';

type WorkExperienceFormPageOptions = {
  createRouteName: string;
  editRouteName: string;
  listRouteName: string;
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

  const pageTitle = computed(() => {
    if (isCreateMode.value) return 'Create Work Experience';
    return isEditMode.value ? 'Edit Work Experience' : 'Work Experience Detail';
  });

  const createEmptyForm = (): WorkExperienceDto => ({
    id: '',
    employeeId: route.params.id ? String(route.params.id) : '',
    employeeName: '',
    companyName: '',
    jobTittle: '',
    startYear: '',
    endYear: '',
    jobDescription: '',
    createdDate: '',
    modifiedDate: '',
    achievement: '',
    companyAddress: '',
    companyPhone: '',
    resignationReason: '',
    username: '',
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
        message: 'Gagal memuat detail pengalaman kerja. Silakan coba lagi.',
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
    const id = route.params.id as string | undefined;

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
      router.push({ name: options.editRouteName, params: { id } });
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
          message: 'Data pengalaman kerja berhasil dibuat!',
        });

        if (form.employeeId) {
          router.push({
            name: options.listRouteName,
            params: { id: form.employeeId },
          });
        } else {
          router.push({ name: options.listRouteName });
        }
      } else {
        const id = route.params.id as string;
        await api.put(`/api/hcadmin/workexperiences/${id}`, form);
        notify({ type: 'success', message: 'Perubahan berhasil disimpan!' });
        router.back();
      }
    } catch (error) {
      notify({
        type: 'error',
        message:
          'Gagal menyimpan data pengalaman kerja. Periksa kembali input Anda.',
      });
      console.error('Gagal menyimpan work experience', error);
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
      state: { clonedData: JSON.stringify({ ...form }) },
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

    const id = route.params.id as string | undefined;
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
    toggleEditMode,
    handleSave,
    handleClone,
  };
};
