<template>
  <AppForm id="applicant-detail-form" @submit="$emit('submit')">
    <!-- 1. Employee Information -->
    <CollabsibleSection title="Employee Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Applicant Personal"
          v-model="form.applicantId"
          url="/api/hcadmin/irc-applicants"
          label-key="fullName"
          value-key="id"
          placeholder="Select applicant personal"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || !isCreateMode || isLocked"
          :required="false"
          :initial-label="form.applicant?.fullName"
        />

        <SingleSelect
          label="Company Name"
          v-model="form.companyId"
          url="/api/hcadmin/companies"
          label-key="name"
          value-key="id"
          placeholder="Select company"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
          :initial-label="form.Company?.name"
        />

        <CompactField
          label="NPWP"
          v-model="npwpModel"
          placeholder="Enter NPWP"
          :disabled="!isEditMode || isLocked"
          column-class="is-6"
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
          @update:model-value="handleEmployeeStatusChange"
        />

        <CompactField
          label="Recruitment Place"
          v-model="form.recruitmentPlacement"
          placeholder="Enter recruitment place"
          column-class="is-6"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
        />

        <SingleSelect
          label="FKP Header"
          v-model="form.fkpRequestId"
          url="/api/hcadmin/fkp-requests"
          label-key="requestNo"
          value-key="fkpRequestId"
          placeholder="Select FKP Header"
          column-class="is-6"
          :searchable="true"
          :disabled="true"
          :required="false"
          :initial-label="form.fkpRequest?.requestNo"
        />

        <!-- Field Outsource (showCompanyOS) -->
        <SingleSelect
          v-if="showCompanyOS"
          label="Company OS"
          v-model="form.companyOsId"
          url="/api/hcadmin/companyos"
          label-key="name"
          value-key="id"
          placeholder="Select company OS"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isLocked"
          :initial-label="form.companyOs?.name"
          :rules="[required]"
        />
      </div>
    </CollabsibleSection>

    <!-- 2. Organization & Assignment -->
    <CollabsibleSection title="Organization & Assignment" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Position"
          :model-value="form.fkpRequest?.position?.id"
          url="/api/hcadmin/positions"
          label-key="name"
          value-key="id"
          placeholder="Select Position"
          column-class="is-6"
          :searchable="true"
          :disabled="true"
          :initial-label="formatPositionLabel(form.fkpRequest?.position)"
        />

        <SingleSelect
          label="Attendance Group"
          v-model="form.attendanceGroupId"
          url="/api/hcadmin/attendance-groups"
          label-key="name"
          value-key="id"
          placeholder="Select attendance group"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
          :initial-label="form.AttendanceGroup?.name"
        />

        <SingleSelect
          label="Direct Supervisor"
          v-model="form.directSpvId"
          url="/api/hcadmin/employments"
          label-key="name"
          :label-formatter="
            (item) =>
              item.employee?.name
                ? `${item.name} - ${item.employee.name}`
                : item.name
          "
          value-key="id"
          placeholder="Select direct supervisor"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
          :initial-label="form.directSpvName"
        />

        <SingleSelect
          label="Indirect Supervisor"
          v-model="form.indirectSpvId"
          url="/api/hcadmin/employments"
          label-key="name"
          value-key="id"
          placeholder="Select indirect supervisor"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isLocked"
          :initial-label="form.IndirectSpv?.name"
        />

        <SingleSelect
          label="Work Location"
          v-model="form.workLocationId"
          url="/api/hcadmin/work-locations"
          label-key="name"
          value-key="id"
          placeholder="Select work location"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isLocked"
          :initial-label="form.workLocation?.name"
          redirect-route-name="work-location-detail"
          :rules="[required]"
        />

        <SingleSelect
          label="Company Office"
          v-model="form.companyOfficeId"
          url="/api/hcadmin/work-locations"
          label-key="name"
          value-key="id"
          placeholder="Select company office"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isLocked"
          :initial-label="form.CompanyOffice?.name"
          :rules="[required]"
        />

        <SingleSelect
          label="Home Base"
          v-model="form.homeBaseLocationId"
          url="/api/hcadmin/work-locations"
          label-key="name"
          value-key="id"
          placeholder="Select home base"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isLocked"
          :initial-label="form.homeBaseLocation?.name"
          :rules="[required]"
        />

        <SingleSelect
          label="Grade"
          v-model="form.gradeId"
          url="/api/hcadmin/grades"
          label-key="name"
          value-key="id"
          placeholder="Select grade"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
          :initial-label="form.grade?.name"
        />

        <!-- Trainee Specific Fields (showTrainee) -->
        <Dropdown
          :disabled="!isEditMode || isLocked"
          :initial-label="form.programType"
          :options="programType"
          :rules="[required]"
          column-class="is-6"
          label="Program Type"
          placeholder="Select Program Type"
          v-if="showTrainee"
          v-model="form.programType"
        />

        <Dropdown
          :disabled="!isEditMode || isLocked"
          :initial-label="form.batchProgram"
          :options="batchProgramOptions"
          :rules="[required]"
          column-class="is-6"
          label="Batch Program"
          placeholder="Select Batch Program"
          v-if="showTrainee"
          v-model="form.batchProgram"
        />
      </div>
    </CollabsibleSection>

    <!-- 3. Employment & Application -->
    <CollabsibleSection title="Employment & Application" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <DatePicker
          label="Effective Date"
          v-model="form.effectiveDate"
          column-class="is-6"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
          @update:model-value="handleEffectiveDateChange"
        />

        <CompactField
          label="Bank Account Number"
          v-model="form.bankAccountNo"
          placeholder="Enter bank account number"
          column-class="is-6"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
        />

        <CompactField
          label="Bank Account Name"
          v-model="form.bankAccountName"
          placeholder="Bank account name"
          column-class="is-6"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
        />

        <CompactField
          label="Salary"
          v-model="form.salary"
          placeholder="Enter salary"
          column-class="is-6"
          :disabled="!isEditMode || isLocked"
          numeric-only
          :rules="[required]"
        />

        <Dropdown
          label="Tax Status"
          v-model="form.taxstatus"
          placeholder="TK"
          column-class="is-6"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
          :options="taxStatusOptions"
        />

        <!-- Date Fields Berdasarkan Employee Status -->
        <DatePicker
          v-if="showContract"
          label="Start Date Contract"
          v-model="form.startDateContract"
          column-class="is-6"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
        />

        <DatePicker
          v-if="showContract"
          label="End Date Contract"
          v-model="form.endDateContract"
          column-class="is-6"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
        />

        <DatePicker
          v-if="showProbation"
          label="End Date Probation"
          v-model="form.endDateProbationDate"
          column-class="is-6"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
        />

        <DatePicker
          v-if="showTrainee"
          label="Official End Date"
          v-model="form.officialEndDate"
          column-class="is-6"
          :disabled="!isEditMode || isLocked"
          :rules="[required]"
        />
      </div>
    </CollabsibleSection>

    <!-- 4. Additional Information -->
    <CollabsibleSection title="Additional Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactTextArea
          label="Remark"
          v-model="form.remark"
          placeholder="Add remark if needed"
          column-class="is-12"
          :disabled="!isEditMode || isLocked"
        />
      </div>
    </CollabsibleSection>
  </AppForm>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AppForm from '@/components/~global/AppForm.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import CompactField from '@/components/~global/CompactField.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';

import type { ApplicantDetail } from './applicant';
import { EmployeeStatus } from '@/components/employment/employment';
import useValidation from '@/composables/validation';
import CollabsibleSection from '../../employee-detail/CollabsibleSection.vue';
import {
  AssignmentProgramType,
  BatchProgram,
} from '@/components/employment/assignment/assignment';
import { TaxStatus } from '@/components/employment/employee-payroll/employee-payroll';
import { formatPositionLabel } from '@/utils/dropdownLabelFormatter';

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

const npwpModel = computed({
  get: () => props.form.npwp ?? props.form.applicant?.npwp ?? '',
  set: (val: string | number | boolean | Date | null | undefined) => {
    const normalized = val === null || val === undefined ? '' : String(val);
    props.form.npwp = normalized;
    if (props.form.applicant) {
      props.form.applicant.npwp = normalized;
    }
  },
});

const employeeStatusOptions = Object.values(EmployeeStatus).map((value) => ({
  label: value,
  value,
}));

const batchProgramOptions = Object.values(BatchProgram).map((value) => ({
  label: `Batch ${value}`,
  value,
}));

// Pembersihan string status untuk pencocokan yang akurat (Apex method equivalent)
const statusNormalized = computed(() => {
  return props.form.employeeStatus
    ? props.form.employeeStatus.toLowerCase()
    : '';
});

// Visibilitas Kondisional yang persis dengan Apex Logic
const showTrainee = computed(() => statusNormalized.value.includes('trainee'));
const showContract = computed(() =>
  statusNormalized.value.includes('contract')
);
const showProbation = computed(() =>
  statusNormalized.value.includes('probation')
);
const showCompanyOS = computed(
  () =>
    statusNormalized.value.includes('out source') ||
    statusNormalized.value.includes('outsource')
);

const taxStatusOptions = Object.values(TaxStatus).map((value) => ({
  label: value,
  value,
}));

// Reset data & auto-assign contract start date ketika status berubah (Sejalan dengan ChangedOnAssignmentStatus di Apex)
const handleEmployeeStatusChange = () => {
  if (showContract.value) {
    props.form.startDateContract = props.form.effectiveDate ?? null;
  } else {
    props.form.startDateContract = null;
    props.form.endDateContract = null;
  }

  if (!showTrainee.value) {
    props.form.programType = null;
    props.form.batchProgram = null;
    props.form.officialEndDate = null;
  }

  if (!showProbation.value) {
    props.form.endDateProbationDate = null;
  }

  if (!showCompanyOS.value) {
    props.form.companyOsId = null;
  }
};

const programType = Object.values(AssignmentProgramType).map((value) => ({
  label: value,
  value,
}));

const handleEffectiveDateChange = (val: string | number | Date | null) => {
  if (showContract.value) {
    props.form.startDateContract = val;
  }
};
</script>
