<template>
  <AppForm id="package-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isCreateMode"
        label="Name"
        v-model="form.name"
        :disabled="true"
        column-class="is-12"
        :rules="[required]"
      />

      <SingleSelect
        label="Package Header"
        v-model="form.packageHeaderId"
        url="/api/hcadmin/package-headers"
        label-key="name"
        value-key="id"
        placeholder="Type to search package header..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isFormPackageHeaderId"
        :initial-label="form.packageHeader?.name"
        redirect-route-name="package-header-detail"
        :rules="[required]"
      />

      <SingleSelect
        label="Payroll Element"
        v-model="form.payrollElementId"
        url="/api/hcadmin/payroll-elements"
        label-key="name"
        value-key="id"
        placeholder="Type to search payroll element..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.payrollElement?.name"
        redirect-route-name="payroll-element-detail"
        :rules="[required]"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      ></SystemInfo>

      <SystemInfo
        v-if="!isEditMode"
        label="Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      ></SystemInfo>
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { PackageItem } from './package';
import CompactField from '@/components/~global/CompactField.vue';
import { useRoute } from 'vue-router';
import { computed } from 'vue';

defineProps<{
  form: PackageItem;
  isEditMode: boolean;
  isCreateMode: boolean;
  packageHeaderId?: string;
}>();

defineEmits(['submit']);

const route = useRoute();

const isFormPackageHeaderId = computed(() => {
  return !!route.query.packageHeaderId;
});

const { required } = useValidation();
</script>
