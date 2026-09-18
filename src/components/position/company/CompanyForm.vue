<template>
  <AppForm id="company-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <ImageUploader
        label="Company Logo"
        :image-url="companyLogoUrl ?? undefined"
        :disabled="!isEditMode"
        @update:modelValue="onCompanyLogoChange"
      />

      <ImageUploader
        label="Culture Logo"
        :image-url="cultureLogoUrl ?? undefined"
        :disabled="!isEditMode"
        @update:modelValue="onCultureLogoChange"
      />
      <CompactField
        label="Company Code"
        v-model="form.companyCode"
        :disabled="!isEditMode"
        required
        column-class="is-3"
        :rules="[required]"
      />

      <CompactField
        label="Company Name"
        v-model="form.name"
        :disabled="!isEditMode"
        required
        column-class="is-6"
      />

      <CompactField
        label="Short Name"
        v-model="form.shortName"
        :disabled="!isEditMode"
        column-class="is-3"
      />

      <CompactField
        label="Account Name"
        v-model="form.accountName"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Authorized Employee"
        v-model="form.authorizedEmployee"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Company Type"
        v-model="form.companyType"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Business Type"
        v-model="form.businessType"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Start Date"
        v-model="form.companyStartDate"
        type="date"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="End Date"
        v-model="form.companyEndDate"
        type="date"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Company Email"
        v-model="form.companyEmail"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Company Phone"
        v-model="form.companyPhone"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Company Fax"
        v-model="form.companyFax"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Company Address"
        v-model="form.companyAddress"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <SingleSelect
        label="Country"
        v-model="form.companyCountryId"
        url="/api/hcadmin/countries"
        label-key="name"
        value-key="id"
        placeholder="Select country..."
        column-class="is-4"
        :searchable="true"
        :disabled="!isEditMode"
        :required="false"
        @update:modelValue="handleCountryChange"
        :initial-label="form.companyCountry?.name"
      />

      <SingleSelect
        :key="`city-${form.companyCountryId || 'empty'}`"
        label="City"
        v-model="form.companyCityId"
        :url="`/api/hcadmin/cities?countryId=${form.companyCountryId}`"
        label-key="name"
        value-key="id"
        placeholder="Select city..."
        column-class="is-4"
        :searchable="true"
        :disabled="!isEditMode || !form.companyCountryId"
        :required="false"
        :initial-label="form.companyCity?.name"
      />

      <CompactField
        label="Zip Code"
        v-model="form.companyZipCode"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <SingleSelect
        label="Bank"
        v-model="form.bankId"
        url="/api/hcadmin/banks"
        label-key="name"
        value-key="id"
        placeholder="Select bank..."
        column-class="is-4"
        :searchable="true"
        :disabled="!isEditMode"
        :required="false"
        :initial-label="form.bank?.name"
      />

      <CompactField
        label="Bank Account"
        v-model="form.bankAccount"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <SingleSelect
        label="Tax Location"
        v-model="form.taxLocationId"
        url="/api/hcadmin/tax-locations"
        label-key="name"
        value-key="id"
        placeholder="Select tax location..."
        column-class="is-4"
        :searchable="true"
        :disabled="!isEditMode"
        :required="false"
        :initial-label="form.taxLocation?.name"
      />

      <CompactField
        label="Tax File Number (NPWP)"
        v-model="form.taxFileNumber"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactField
        label="Company Vision"
        v-model="form.companyVision"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactField
        label="Company Mission"
        v-model="form.companyMission"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactField
        label="Corporate Culture"
        v-model="form.corporateCulture"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactField
        label="Remark"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-12"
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
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="organization"
    label="Company History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import { ref, watch, onBeforeUnmount } from 'vue';

import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';

import type { Company } from './company';

import { useStorage } from '@/composables/useStorage';
import ImageUploader from '@/components/~global/ImageUploader.vue';

import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

const { required } = useValidation();

const props = defineProps<{
  form: Company;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

const emit = defineEmits<{
  (e: 'submit'): void;
  (e: 'update:company-logo', file: File | null): void;
  (e: 'update:culture-logo', file: File | null): void;
}>();

const { getStorageImage } = useStorage();

const companyLogoFileName = ref('');

const cultureLogoFileName = ref('');

const companyLogoUrl = ref<string | null>(null);

const cultureLogoUrl = ref<string | null>(null);

let companyObjectUrl: string | null = null;

let cultureObjectUrl: string | null = null;

watch(
  () => props.form.companyLogo,
  async (value) => {
    if (!value) {
      companyLogoUrl.value = null;
      return;
    }

    const url = await getStorageImage(value);

    if (url) {
      companyLogoUrl.value = url;
    }
  },
  {
    immediate: true,
  }
);

watch(
  () => props.form.cultureLogo,
  async (value) => {
    if (!value) {
      cultureLogoUrl.value = null;
      return;
    }

    const url = await getStorageImage(value);

    if (url) {
      cultureLogoUrl.value = url;
    }
  },
  {
    immediate: true,
  }
);

const onCompanyLogoChange = (file: File | null) => {
  if (!file) {
    return;
  }

  companyLogoFileName.value = file.name;

  if (companyObjectUrl) {
    URL.revokeObjectURL(companyObjectUrl);
  }

  companyObjectUrl = URL.createObjectURL(file);

  companyLogoUrl.value = companyObjectUrl;

  emit('update:company-logo', file);
};

const onCultureLogoChange = (file: File | null) => {
  if (!file) {
    return;
  }

  cultureLogoFileName.value = file.name;

  if (cultureObjectUrl) {
    URL.revokeObjectURL(cultureObjectUrl);
  }

  cultureObjectUrl = URL.createObjectURL(file);

  cultureLogoUrl.value = cultureObjectUrl;

  emit('update:culture-logo', file);
};

onBeforeUnmount(() => {
  if (companyObjectUrl) {
    URL.revokeObjectURL(companyObjectUrl);
  }

  if (cultureObjectUrl) {
    URL.revokeObjectURL(cultureObjectUrl);
  }
});

const handleCountryChange = () => {
  props.form.companyCityId = null;
};
</script>
