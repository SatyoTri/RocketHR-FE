<template>
  <AppForm id="applicant-detail-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <SingleSelect
        label="Applicant"
        v-model="form.applicantId"
        url="/api/hcadmin/irc-applicants"
        label-key="fullName"
        value-key="id"
        placeholder="type to search applicants"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || !isCreateMode || isLocked"
        :required="false"
        :initial-label="form.applicant?.fullName"
      />

      <SingleSelect
        label="Fkp Request"
        v-model="form.fkpRequestId"
        url="/api/hcadmin/fkp-requests"
        label-key="requestNo"
        value-key="fkpRequestId"
        placeholder="type to search fkp requests"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :required="false"
        :initial-label="form.fkpRequest?.requestNo"
      />

      <CompactField
        label="NPWP"
        :model-value="form.applicant?.npwp"
        :disabled="!isEditMode || isLocked"
        column-class="is-6"
      />

      <SingleSelect
        label="Direct SPV"
        v-model="form.directSpvId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="type to search employments"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
        :initial-label="form.directSpvName"
      />

      <SingleSelect
        label="Indirect SPV"
        v-model="form.indirectSpvId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="type to search employments"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :initial-label="form.IndirectSpv?.name"
      />

      <SingleSelect
        label="Company"
        v-model="form.companyId"
        url="/api/hcadmin/companies"
        label-key="name"
        value-key="id"
        placeholder="type to search company"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
        :initial-label="form.Company?.name"
      />

      <SingleSelect
        label="Position"
        :model-value="form.fkpRequest?.position.id"
        url="/api/hcadmin/positions"
        label-key="name"
        value-key="id"
        placeholder="type to search position"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :initial-label="form.fkpRequest?.position?.name"
      />

      <SingleSelect
        label="Grade"
        v-model="form.gradeId"
        url="/api/hcadmin/grades"
        label-key="name"
        value-key="id"
        placeholder="type to search grade"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
        :initial-label="form.grade?.name"
      />

      <SingleSelect
        label="Attendance Group"
        v-model="form.attendanceGroupId"
        url="/api/hcadmin/attendance-groups"
        label-key="name"
        value-key="id"
        placeholder="type to search attendance group"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
        :initial-label="form.AttendanceGroup?.name"
      />

      <SingleSelect
        label="Work Location"
        v-model="form.workLocationId"
        url="/api/hcadmin/work-locations"
        label-key="name"
        value-key="id"
        placeholder="type to search work location"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :initial-label="form.workLocation?.name"
        redirect-route-name="work-location-detail"
        :rules="[required]"
      />

      <SingleSelect
        label="Home Base Location"
        v-model="form.homeBaseLocationId"
        url="/api/hcadmin/work-locations"
        label-key="name"
        value-key="id"
        placeholder="type to search home base location"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :initial-label="form.homeBaseLocation?.name"
        :rules="[required]"
      />

      <SingleSelect
        label="Company Office"
        v-model="form.companyOfficeId"
        url="/api/hcadmin/work-locations"
        label-key="name"
        value-key="id"
        placeholder="type to search company office"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :initial-label="form.CompanyOffice?.name"
        :rules="[required]"
      />

      <Dropdown
        label="Employee Status"
        v-model="form.employeeStatus"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
        :options="employeeStatusOptions"
        :initial-label="form.employeeStatus"
        :rules="[required]"
      />

      <SingleSelect
        v-if="isOutsource"
        label="Company OS"
        v-model="form.companyOsId"
        url="/api/hcadmin/companies"
        label-key="name"
        value-key="id"
        placeholder="type to search company"
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || isLocked"
        :initial-label="form.companyOs?.name"
        :rules="[required]"
      />

      <CompactField
        label="Recruitment Placement"
        v-model="form.recruitmentPlacement"
        placeholder="Enter Recruitment Placement"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
      />

      <DatePicker
        label="Effective Date"
        v-model="form.effectiveDate"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
      />

      <DatePicker
        v-if="requiresContractDates"
        label="Start Date Contract"
        v-model="form.startDateContract"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
      />

      <DatePicker
        v-if="requiresContractDates"
        label="End Date Contract"
        v-model="form.endDateContract"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
      />

      <DatePicker
        v-if="requiresProbationEndDate"
        label="End Date Probation"
        v-model="form.endDateProbationDate"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
      />

      <DatePicker
        v-if="requiresOfficialEndDate"
        label="Official End Date"
        v-model="form.officialEndDate"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
      />

      <CompactField
        label="Salary"
        v-model="form.salary"
        placeholder="0"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
        numeric-only
        :rules="[required]"
      />

      <CompactField
        label="Bank Account Name"
        v-model="form.bankAccountName"
        placeholder="Account Holder Name"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
      />

      <CompactField
        label="Bank Account No"
        v-model="form.bankAccountNo"
        placeholder="Account Number"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
      />

      <CompactField
        label="Tax Status"
        v-model="form.taxstatus"
        placeholder="e.g. TK/0"
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
        :rules="[required]"
      />

      <CompactTextArea
        label="Remark"
        v-model="form.remark"
        placeholder="Additional notes..."
        column-class="is-6"
        :disabled="!isEditMode || isLocked"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AppForm from '@/components/~global/AppForm.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import CompactField from '@/components/~global/CompactField.vue';
import Dropdown from '@/components/~global/Dropdown.vue';

import type { ApplicantDetail } from './applicant';
import { EmployeeStatus } from '@/components/employment/employment';
import useValidation from '@/composables/validation';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';

const props = defineProps<{
  form: ApplicantDetail;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();

defineEmits<{
  (e: 'submit'): void;
}>();

const { required } = useValidation();
const employeeStatusOptions = Object.values(EmployeeStatus).map((value) => ({
  label: value,
  value,
}));
const status = computed(
  () => props.form.employeeStatus?.toLowerCase().replace(/\s+/g, '') ?? ''
);
const isOutsource = computed(() => status.value.includes('outsource'));
const requiresContractDates = computed(() => status.value.includes('contract'));
const requiresProbationEndDate = computed(() =>
  status.value.includes('probation')
);
const requiresOfficialEndDate = computed(() =>
  status.value.includes('trainee')
);
</script>
