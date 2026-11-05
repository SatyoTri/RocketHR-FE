<template>
  <AppForm id="employee-discipline-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isCreateMode"
        label="Letter No"
        v-model="form.letterNo"
        :disabled="true"
        column-class="is-6"
      />

      <Dropdown
        label="Discipline Category"
        v-model="form.disciplineCategory"
        :disabled="!isEditMode || isEmploymentLocked"
        column-class="is-6"
        :options="disciplineCategoryOptions"
      />

      <SingleSelect
        label="Employee No"
        v-model="form.employmentId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search employee..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.employment?.name"
        redirect-route-name="employment-detail"
      />

      <SingleSelect
        label="Requestor"
        v-model="form.employmentIdRequestor"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search requestor..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.employmentRequestor?.name"
        redirect-route-name="employment-detail"
      />

      <SingleSelect
        label="Warning Level"
        v-model="form.disciplineId"
        url="/api/hcadmin/set-disciplines"
        label-key="name"
        value-key="id"
        placeholder="Type to search discipline..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.discipline?.name"
        redirect-route-name="set-discipline-detail"
      />

      <SingleSelect
        label="Validate By"
        v-model="form.validateBy"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search employee..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.validateByEmployment?.name"
        redirect-route-name="employment-detail"
      />

      <!-- DATES -->
      <DatePicker
        label="Input Date"
        type="date"
        v-model="form.inputDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Validation Date"
        type="date"
        v-model="form.validationDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Start Date"
        type="date"
        v-model="form.startDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="End Date"
        type="date"
        v-model="form.endDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <!-- COMPANY REGULATIONS -->
      <SingleSelect
        label="Company Regulation 1"
        v-model="form.companyRegulationType1"
        url="/api/hcadmin/company-regulations"
        label-key="name"
        value-key="id"
        placeholder="Select regulation 1..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.companyRegulation1?.name"
        redirect-route-name="company-regulation-detail"
      />

      <SingleSelect
        label="Company Regulation 2"
        v-model="form.companyRegulationType2"
        url="/api/hcadmin/company-regulations"
        label-key="name"
        value-key="id"
        placeholder="Select regulation 2..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.companyRegulation2?.name"
        redirect-route-name="company-regulation-detail"
      />

      <SingleSelect
        label="Company Regulation 3"
        v-model="form.companyRegulationType3"
        url="/api/hcadmin/company-regulations"
        label-key="name"
        value-key="id"
        placeholder="Select regulation 3..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.companyRegulation3?.name"
        redirect-route-name="company-regulation-detail"
      />

      <SingleSelect
        label="Company Regulation 4"
        v-model="form.companyRegulationType4"
        url="/api/hcadmin/company-regulations"
        label-key="name"
        value-key="id"
        placeholder="Select regulation 4..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.companyRegulation4?.name"
        redirect-route-name="company-regulation-detail"
      />

      <SingleSelect
        label="Company Regulation 5"
        v-model="form.companyRegulationType5"
        url="/api/hcadmin/company-regulations"
        label-key="name"
        value-key="id"
        placeholder="Select regulation 5..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.companyRegulation5?.name"
        redirect-route-name="company-regulation-detail"
      />

      <CompactTextArea
        label="Violation Type"
        v-model="form.violationType"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CheckBox
        label="Status (Aktif/ Tidak Aktif)"
        v-model="form.isActive"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <SystemInfo
        v-if="!isCreateMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <SystemInfo
        v-if="!isCreateMode"
        label="Last Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import { DiscplineCategory, type EmployeeDiscipline } from './discipline';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import CheckBox from '@/components/~global/CheckBox.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import Dropdown from '@/components/~global/Dropdown.vue';

defineProps<{
  form: EmployeeDiscipline;
  isEditMode: boolean;
  isCreateMode: boolean;
  isEmploymentLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const disciplineCategoryOptions = Object.values(DiscplineCategory).map(
  (value) => ({
    label: value,
    value,
  })
);
</script>
