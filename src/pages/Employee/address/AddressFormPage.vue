<template>
  <div>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton></BackButton>
        <div>
          <h1 class="title is-4 mb-1">{{ pageTitle }}</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="is-flex" style="gap: 5px">
          <Button
            v-if="!isCreateMode"
            color="link"
            size="small"
            icon-left="fas fa-edit"
            @click="toggleEditMode"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="info"
            size="small"
            icon-left="fas fa-save"
            :loading="saving"
            @click="handleSave"
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            icon-left="fas fa-copy"
            :loading="saving"
            @click="handleClone"
          >
            Clone
          </Button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">Memuat data...</button>
    </div>

    <AddressFormDetail
      v-else
      :form="form"
      :isEditMode="isEditMode"
      :is-create-mode="isCreateMode"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AddressFormDetail from '@/components/employee/address/AddressForm.vue';
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';
import { Address } from '@/components/employee/address/address';
import { api } from '@/boot/axios';
import type { DefaultResponse } from '@/types/response';

import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const saving = ref(false);

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Address';
  return isEditMode.value ? 'Edit Address' : 'Address Detail';
});

const isCreateMode = computed(() => route.name === 'address-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'address-edit'
);

const createEmptyForm = (): Address => ({
  id: '',
  createdDate: undefined,
  modifiedDate: undefined,
  createdBy: '',
  modifiedBy: '',
  extId: '',
  uuid: '',

  address: '',
  type: '',
  stayStatus: '',
  city: '',
  phone: '',
  country: '',
  employeeId: route.query.employeeId ? String(route.query.employeeId) : '',
  province: '',
  zipCode: '',
  primaryFlag: 'N',
  employeeName: '',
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
      message: 'Gagal memuat detail alamat. Silakan coba lagi.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
  const addressId = route.params.id as string;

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

    fetchAddressDetail(addressId);
    router.back();
  } else {
    router.push({
      name: 'address-edit',
      params: {
        id: addressId,
      },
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
        message: 'Data alamat berhasil dibuat!',
      });

      if (form.employeeId) {
        router.push({
          name: 'employee-address',
          params: {
            id: form.employeeId,
          },
        });
      } else {
        router.push({
          name: 'employee-address',
        });
      }
    } else {
      const addressId = route.params.id as string;

      await api.put(`/api/hcadmin/addresses/${addressId}`, form);

      notify({
        type: 'success',
        message: 'Perubahan berhasil disimpan!',
      });

      router.back();
    }
  } catch (error) {
    notify({
      type: 'error',
      message: 'Gagal menyimpan data alamat. Periksa kembali input Anda.',
    });

    console.error('Gagal menyimpan data alamat', error);
  } finally {
    saving.value = false;
  }
};

const handleClone = async () => {
  const clonedData = {
    ...form,
  };

  notify({
    type: 'info',
    message: 'Membuka form pembuatan dengan data yang disalin...',
  });

  router.push({
    name: 'employee-address-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());
    return;
  }

  const addressId = route.params.id as string | undefined;

  if (addressId) {
    fetchAddressDetail(addressId);
  }
});
</script>
