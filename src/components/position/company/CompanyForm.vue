<template>
  <div class="columns is-multiline is-variable is-1">
    <!-- ==================== BASIC INFO ==================== -->
    <CompactField
      label="Company Code"
      v-model="form.companyCode"
      :disabled="!isEditMode"
      required
      column-class="is-3"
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

    <!-- Catatan: Jika CompactField mendukung type="date", Anda bisa menambahkannya. 
           Jika tidak, biarkan sebagai text biasa atau gunakan DatePicker Component Anda -->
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

    <!-- ==================== CONTACT & ADDRESS ==================== -->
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

    <!-- Karena Company Entity tidak memiliki stateId, relasi langsung turun ke City -->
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

    <!-- ==================== BANK & TAX ==================== -->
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

    <!-- ==================== VISION & MISSION ==================== -->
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
    <!-- ==================== LOGOS ==================== -->
    <div class="column is-6">
      <label class="label is-small">Company Logo</label>

      <!-- Preview Gambar (Dari server atau dari file yang baru di-browse) -->
      <div class="mb-2">
        <img
          v-if="companyLogoPreview || form.companyLogo"
          :src="companyLogoPreview || form.companyLogo"
          alt="Company Logo"
          style="
            max-height: 120px;
            border-radius: 6px;
            border: 1px solid #ddd;
            padding: 4px;
          "
        />
        <div v-else class="has-text-grey is-size-7 mb-2">No logo uploaded</div>
      </div>

      <!-- Input File -->
      <div class="file is-small has-name is-fullwidth" v-if="isEditMode">
        <label class="file-label">
          <input
            class="file-input"
            type="file"
            accept="image/png, image/jpeg, image/webp, image/svg+xml"
            @change="onCompanyLogoChange"
          />
          <span class="file-cta">
            <span class="file-icon"><i class="fas fa-upload"></i></span>
            <span class="file-label">Choose image...</span>
          </span>
          <span class="file-name">{{
            companyLogoFileName || 'No file uploaded'
          }}</span>
        </label>
      </div>
    </div>

    <div class="column is-6">
      <label class="label is-small">Culture Logo</label>

      <div class="mb-2">
        <img
          v-if="cultureLogoPreview || form.cultureLogo"
          :src="cultureLogoPreview || form.cultureLogo"
          alt="Culture Logo"
          style="
            max-height: 120px;
            border-radius: 6px;
            border: 1px solid #ddd;
            padding: 4px;
          "
        />
        <div v-else class="has-text-grey is-size-7 mb-2">
          No culture logo uploaded
        </div>
      </div>

      <div class="file is-small has-name is-fullwidth" v-if="isEditMode">
        <label class="file-label">
          <input
            class="file-input"
            type="file"
            accept="image/png, image/jpeg, image/webp, image/svg+xml"
            @change="onCultureLogoChange"
          />
          <span class="file-cta">
            <span class="file-icon"><i class="fas fa-upload"></i></span>
            <span class="file-label">Choose image...</span>
          </span>
          <span class="file-name">{{
            cultureLogoFileName || 'No file uploaded'
          }}</span>
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import type { Company } from './company';

const props = defineProps<{
  form: Company;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

const handleCountryChange = () => {
  props.form.companyCityId;
};

import { ref } from 'vue';

const emit = defineEmits<{
  (e: 'update:company-logo', file: File | null): void;
  (e: 'update:culture-logo', file: File | null): void;
}>();

const companyLogoFileName = ref<string>('');
const companyLogoPreview = ref<string | null>(null);

const cultureLogoFileName = ref<string>('');
const cultureLogoPreview = ref<string | null>(null);

const onCompanyLogoChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    const file = target.files[0];
    companyLogoFileName.value = file.name;

    companyLogoPreview.value = URL.createObjectURL(file);

    emit('update:company-logo', file);
  } else {
    companyLogoFileName.value = '';
    companyLogoPreview.value = null;
    emit('update:company-logo', null);
  }
};

const onCultureLogoChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    const file = target.files[0];
    cultureLogoFileName.value = file.name;

    cultureLogoPreview.value = URL.createObjectURL(file);

    emit('update:culture-logo', file);
  } else {
    cultureLogoFileName.value = '';
    cultureLogoPreview.value = null;
    emit('update:culture-logo', null);
  }
};
</script>
