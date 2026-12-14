<template>
  <AppForm id="assignment-form" @submit="$emit('submit')">
    <CollabsibleSection title="Assignment Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          v-if="!isEditMode"
          label="Assignment No"
          v-model="form.name"
          :disabled="!isEditMode"
          column-class="is-12"
        />

        <SingleSelect
          label="Employee No"
          v-model="form.employmentId"
          url="/api/hcadmin/employments"
          label-key="name"
          :label-formatter="
            (item) =>
              item.employee?.name
                ? `${item.name} - ${item.employee.name}`
                : item.name
          "
          value-key="id"
          placeholder="Type to search employment..."
          column-class="is-12"
          :searchable="true"
          :disabled="!isCreateMode || isLocked"
          :initial-label="
            form.employment
              ? form.employment.employee?.name
                ? `${form.employment.name} - ${form.employment.employee.name}`
                : form.employment.name
              : undefined
          "
          :rules="[required]"
          redirect-route-name="employment-detail"
        />

        <CompactField
          v-if="!isEditMode"
          label="Full Name"
          :model-value="form.employment?.employee?.name"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <SingleSelect
          label="Company"
          v-model="form.companyId"
          url="/api/hcadmin/companies"
          label-key="name"
          value-key="id"
          placeholder="Type to search company..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.company?.name"
          redirect-route-name="company-detail"
        />

        <Dropdown
          label="Employee Status"
          v-model="form.employeeStatus"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="assignmentEmployeeStatusOptions"
          :initial-label="form.employeeStatus"
          :rules="[required]"
        />

        <Dropdown
          label="Assignment Status"
          v-model="form.status"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
          :options="assignmentStatusOptions"
          :initial-label="form.status"
        />

        <Dropdown
          label="Assignment Type"
          v-model="form.type"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
          :options="assignmentTypeOptions"
          :initial-label="form.type"
        />

        <Dropdown
          label="Action Type"
          v-model="form.actionType"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="assignmentActionTypeOptions"
          :initial-label="form.actionType"
          :rules="[required]"
        />

        <SingleSelect
          label="Attendance Group"
          v-model="form.attendanceGroupId"
          url="/api/hcadmin/attendance-groups"
          label-key="name"
          value-key="id"
          placeholder="Type to search attendance group..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.attendanceGroup?.name"
          :rules="[required]"
          redirect-route-name="attendance-group-detail"
        />

        <SingleSelect
          label="Payroll Period"
          v-model="form.payrollPeriodId"
          url="/api/hcadmin/payroll-periods"
          label-key="name"
          value-key="id"
          placeholder="Type to search payroll period..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.payrollPeriod?.name"
          :rules="[required]"
        />

        <DatePicker
          label="Start Date"
          v-model="form.startDate"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <DatePicker
          label="End Date"
          v-model="form.endDate"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <CompactField
          v-if="!isEditMode"
          label="Length Of Assignment"
          v-model="form.lengthOfAssignment"
          :disabled="!isEditMode"
        />

        <DatePicker
          label="End Period"
          v-model="form.endPeriod"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <SingleSelect
          label="Direct Supervisor"
          v-model="form.employmentDirectToId"
          url="/api/hcadmin/employments"
          label-key="name"
          value-key="id"
          placeholder="Type to search direct employment..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.employmentDirectTo?.name"
          redirect-route-name="employment-detail"
          :rules="[required]"
        />

        <SingleSelect
          label="Indirect Supervisor"
          v-model="form.employmentIndirectToId"
          url="/api/hcadmin/employments"
          label-key="name"
          value-key="id"
          placeholder="Type to search indirect employment..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.employmentIndirectTo?.name"
          redirect-route-name="employment-detail"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Mutation Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <Dropdown
          label="Mutation Type"
          v-model="form.mutationType"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="mutationTypeOptions"
          :initial-label="form.mutationType"
        />

        <CheckBox
          label="Is Mutation"
          type="checkbox"
          v-model="form.isMutation"
          :disabled="!isEditMode"
          column-class="is-3"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection
      title="Assignment Detail Information"
      :default-open="true"
    >
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Work Location"
          v-model="form.locationId"
          url="/api/hcadmin/work-locations"
          label-key="name"
          value-key="id"
          placeholder="Type to search work location..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.location?.name"
          redirect-route-name="work-location-detail"
          :rules="[required]"
        />

        <SingleSelect
          label="Company Office"
          v-model="form.companyOfficeId"
          url="/api/hcadmin/work-locations"
          label-key="name"
          value-key="id"
          placeholder="Type to search company office..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.companyOffice?.name"
          redirect-route-name="work-location-detail"
          :rules="[required]"
        />

        <SingleSelect
          label="Home Base"
          v-model="form.homeBaseId"
          url="/api/hcadmin/work-locations"
          label-key="name"
          value-key="id"
          placeholder="Type to search home base..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.homeBase?.name"
          redirect-route-name="work-location-detail"
          :rules="[required]"
        />

        <CompactField
          label="Recruitment Place"
          v-model="form.recruitmentPlace"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <SingleSelect
          label="Grade"
          v-model="form.gradeId"
          url="/api/hcadmin/grades"
          label-key="name"
          value-key="id"
          placeholder="Type to search grade..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.grade?.name"
          redirect-route-name="grade-detail"
          :rules="[required]"
        />

        <SingleSelect
          label="Position"
          v-model="form.positionId"
          url="/api/hcadmin/positions"
          label-key="name"
          value-key="id"
          :label-formatter="
            (item) => `${item.name} - ${formatDateID(item.endDate)}`
          "
          :initial-label="form.position?.name"
          placeholder="Type to search position..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :rules="[required]"
          redirect-route-name="position-detail"
        />

        <CompactField
          v-if="!isEditMode"
          label="Organization Name"
          :model-value="form.position?.organization?.name"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          v-if="!isEditMode"
          label="Organization Group Name"
          :model-value="form.position?.organization?.organizationGroup?.name"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          v-if="!isEditMode"
          label="Job Title Name"
          :model-value="form.position?.jobTitle?.name"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          v-if="!isEditMode"
          label="Job Title Group Name"
          :model-value="form.position?.jobTitle?.jobTitleGroups?.name"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          v-if="!isEditMode"
          label="Position Level"
          :model-value="form.position?.positionLevel?.name"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <Dropdown
          label="Program Type"
          v-model="form.programType"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="assignmentProgramTypeOptions"
          :initial-label="form.programType"
        />

        <Dropdown
          label="Batch Program"
          v-model="form.batchProgram"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="batchProgramOptions"
          :initial-label="form.batchProgram"
        />

        <CompactField
          label="Letter Number"
          v-model="form.letterNumber"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- ADDITIONAL INFORMATION                    -->
    <!-- ========================================== -->
    <CollabsibleSection title="Additional Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactTextArea
          label="Remark"
          v-model="form.remark"
          :disabled="!isEditMode"
          column-class="is-12"
        />

        <CheckBox
          label="Is Primary"
          type="checkbox"
          v-model="form.primaryFlag"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CheckBox
          label="SO Non Selling"
          type="checkbox"
          v-model="form.soNonSelling"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CheckBox
          label="SO Account Maintenance"
          type="checkbox"
          v-model="form.soAccountMaintenance"
          :disabled="!isEditMode"
          column-class="is-3"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- SYSTEM INFORMATION                        -->
    <!-- ========================================== -->
    <CollabsibleSection
      v-if="!isEditMode"
      title="System Information"
      :default-open="false"
    >
      <div class="columns is-multiline is-variable is-1">
        <SystemInfo
          label="Created By"
          :name="form.createdBy"
          :date="form.createdDate"
          column-class="is-6"
        />

        <SystemInfo
          label="Modified By"
          :name="form.modifiedBy"
          :date="form.modifiedDate"
          column-class="is-6"
        />
      </div>
      <HistoryTable
        v-if="!isEditMode && form.id"
        type="employment"
        label="Assignment History"
        :entity-id="form.id"
        :show-divider="true"
      />
    </CollabsibleSection>
  </AppForm>
</template>

<script setup lang="ts">
import CheckBox from '@/components/~global/CheckBox.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

import type { Assignment } from './assignment';

import {
  AssignmentType,
  AssignmentStatus,
  AssignmentEmployeeStatus,
  AssignmentProgramType,
  AssignmentActionType,
  BatchProgram,
  MutationType,
} from './assignment';
import HistoryTable from '@/components/history/HistoryTable.vue';
import { formatDateID } from '@/composables/useDateFormat';

const pros = defineProps<{
  form: Assignment;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const assignmentTypeOptions = Object.values(AssignmentType).map((value) => ({
  label: value,
  value,
}));

const assignmentStatusOptions = Object.values(AssignmentStatus).map(
  (value) => ({
    label: value,
    value,
  })
);

const assignmentEmployeeStatusOptions = Object.values(
  AssignmentEmployeeStatus
).map((value) => ({
  label: value,
  value,
}));

const assignmentProgramTypeOptions = Object.values(AssignmentProgramType).map(
  (value) => ({
    label: value,
    value,
  })
);

const assignmentActionTypeOptions = Object.values(AssignmentActionType).map(
  (value) => ({
    label: value,
    value,
  })
);

const batchProgramOptions = Object.values(BatchProgram).map((value) => ({
  label: `Batch ${value}`,
  value,
}));

const mutationTypeOptions = Object.values(MutationType).map((value) => ({
  label: value,
  value,
}));
</script>
