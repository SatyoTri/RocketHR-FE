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
            color="secondary"
            size="small"
            @click="toggleEditMode"
            permission="employee.address.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="!isCreateMode"
            color="secondary"
            size="small"
            @click="handleDelete"
            permission="employee.education.delete"
          >
            Delete
          </Button>

          <Button
            v-if="isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            type="submit"
            form="address-form"
            :permission="
              isCreateMode ? 'employee.address.create' : 'employee.address.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="secondary"
            size="small"
            :loading="saving"
            @click="handleClone"
            permission="employee.address.delete"
          >
            Clone
          </Button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">
        Loading data...
      </button>
    </div>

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
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';
import { useAddressFormPage } from '@/composables/employee/address/useAddressFormPage';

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
