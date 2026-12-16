import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import type { DefaultResponse } from '@/types/response';
import type { Address } from '@/components/employee/address/address';

type AddressFormPageOptions = {
  createRouteName: string;
  editRouteName: string;
  listRouteName: string;
  addressIdParam?: string;
};

const getRouteValue = (value: string | string[] | undefined) => {
  if (typeof value === 'string') return value;
  return Array.isArray(value) ? value[0] ?? '' : '';
};

export const useAddressFormPage = (options: AddressFormPageOptions) => {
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
  const addressId = () =>
    getRouteValue(
      route.params[options.addressIdParam ?? 'id'] as
        | string
        | string[]
        | undefined
    );

  const pageTitle = computed(() => {
    if (isCreateMode.value) return 'Create Address';
    return isEditMode.value ? 'Edit Address' : 'Address Detail';
  });

  const createEmptyForm = (): Address => ({
    id: '',
    createdDate: undefined,
    modifiedDate: undefined,
    createdBy: null,
    modifiedBy: null,
    extId: null,
    uuid: null,
    address: null,
    rt: null,
    rw: null,
    subDistrict: null,
    district: null,
    type: null,
    stayStatus: null,
    city: null,
    phone: null,
    country: null,
    employeeId: route.params.id ? String(route.params.id) : null,
    province: null,
    zipCode: null,
    primaryFlag: 'N',
    employeeName: null,
  });

  const form = reactive<Address>(createEmptyForm());

  const fetchAddressDetail = async (addressId: string) => {
    loading.value = true;

    try {
      const response = await api.get<DefaultResponse<Address>>(
        `/api/hcadmin/addresses/${addressId}`
      );
      Object.assign(form, response.data);
    } catch (error) {
      notify({
        type: 'error',
        message: 'Failed to load address details. Please try again.',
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
    const currentAddressId = addressId();

    if (!currentAddressId) return;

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

      void fetchAddressDetail(currentAddressId);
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
      title: isCreateMode.value ? 'Create Address' : 'Save Changes',
      message: isCreateMode.value
        ? 'Are you sure you want to create this new address record?'
        : 'Are you sure you want to save these changes?',
      confirmText: isCreateMode.value ? 'Yes, Create' : 'Yes, Save',
      type: 'is-success',
    });

    if (!isConfirmed) return;

    saving.value = true;

    try {
      if (isCreateMode.value) {
        await api.post('/api/hcadmin/addresses', form);
        notify({
          type: 'success',
          message: 'Address data created successfully!',
        });

        if (form.employeeId) {
          router.back();
        } else {
          router.push({ name: options.listRouteName });
        }
      } else {
        await api.put(`/api/hcadmin/addresses/${addressId()}`, form);
        notify({ type: 'success', message: 'Changes saved successfully!' });
        router.back();
      }
    } catch (error) {
      notify({
        type: 'error',
        message: 'Failed to save address data. Please check your input.',
      });
      console.error('Failed to save address data', error);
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
      state: { clonedData: JSON.stringify({ ...form }) },
    });
  };

  const handleDelete = async (row: Address) => {
    const isConfirmed = await confirm({
      title: 'Delete Address Record',
      message: `Are you sure you want to delete this address record?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel',
      type: 'is-danger',
    });

    if (!isConfirmed) return;

    try {
      await api.delete(`/api/hcadmin/addresses/${route.params.id}`);

      notify({
        type: 'success',
        message: 'Data address berhasil dihapus.',
      });
      router.back();
    } catch (error: any) {
      notify({
        type: 'error',
        message: error.message || 'Gagal menghapus data address.',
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

    const currentAddressId = addressId();
    if (currentAddressId) {
      void fetchAddressDetail(currentAddressId);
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
