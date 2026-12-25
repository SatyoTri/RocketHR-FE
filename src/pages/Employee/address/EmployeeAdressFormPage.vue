<template>
  <div>
    <FormPageHeader
      :title="pageTitle"
      form-id="address-form"
      :is-create-mode="isCreateMode"
      :is-edit-mode="isEditMode"
      :saving="saving"
      :permissions="permissions"
      @toggle-edit="toggleEditMode"
      @delete="handleDelete"
      @clone="handleClone"
    />

    <LoadingState v-if="loading" />

    <AddressFormDetail
      v-else
      :form="form"
      @submit="handleSave"
      :is-edit-mode="isEditMode"
      :is-create-mode="isCreateMode"
      :is-locked="isLocked"
    />
  </div>
</template>

<script setup lang="ts">
import AddressFormDetail from '@/components/employee/address/AddressForm.vue';
import FormPageHeader from '@/components/~global/FormPageHeader.vue';
import LoadingState from '@/components/~global/LoadingState.vue';
import { useAddressFormPage } from '@/composables/employee/address/useAddressFormPage';

const permissions = {
  create: 'employee.address.create',
  edit: 'employee.address.edit',
  delete: 'employee.address.delete',
  clone: 'employee.address.clone',
};

const {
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
} = useAddressFormPage({
  createRouteName: 'employee-address-create',
  editRouteName: 'employee-address-edit',
  listRouteName: 'address-list',
  addressIdParam: 'addressId',
});
</script>
