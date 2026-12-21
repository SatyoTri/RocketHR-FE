<template>
  <AppForm id="job-title-form" @submit="$emit('submit')">
    <!-- Letter Information -->
    <CollabsibleSection title="Job Title Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Submitted By"
          v-model="form.submittedByPositionId"
          url="/api/hcadmin/positions"
          label-key="name"
          value-key="id"
          placeholder="Search position..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="
            formatNameCodeLabel(
              form.submittedByPositionName,
              form.submittedByPositionCode
            )
          "
        />

        <CompactField
          label="Letter No."
          v-model="form.letterNo"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <SingleSelect
          label="Approved By"
          v-model="form.approvedByPositionId"
          url="/api/hcadmin/positions"
          label-key="name"
          value-key="id"
          placeholder="Search position..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="
            formatNameCodeLabel(
              form.approvedByPositionName,
              form.approvedByPositionCode
            )
          "
        />

        <CompactField
          label="Letter No. II"
          v-model="form.letterNoIi"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <Dropdown
          label="Flag Incentive"
          v-model="form.flagIncentive"
          :options="flagIncentiveOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-6"
          :initial-label="form.flagIncentive"
          :rules="[required]"
        />

        <CompactField
          label="Revision No."
          v-model="form.revisionNo"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Job Title ID"
          v-model="form.code"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Job Code"
          v-model="form.jobNo"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Job Title Name"
          v-model="form.name"
          :disabled="!isEditMode"
          required
          column-class="is-6"
          :rules="[required]"
        />

        <DatePicker
          label="Start Date"
          v-model="form.startDate"
          :disabled="!isEditMode"
          required
          column-class="is-6"
          :rules="[required]"
        />

        <SingleSelect
          label="Job Family"
          v-model="form.jobFamilyId"
          url="/api/hcadmin/job-families"
          label-key="name"
          value-key="id"
          placeholder="Search job family..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isDisabled"
          :rules="[required]"
          :initial-label="form.jobFamilyName"
          redirect-route-name="job-family-detail"
        />

        <DatePicker
          label="End Date"
          v-model="form.endDate"
          :disabled="!isEditMode"
          required
          column-class="is-6"
          :rules="[required]"
        />

        <SingleSelect
          label="Job Title Group"
          v-model="form.jobTitleGroup"
          url="/api/hcadmin/job-title-groups"
          label-key="name"
          value-key="id"
          placeholder="Search job title group..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isFormJobTitleGroup"
          :rules="[required]"
          :initial-label="form.jobTitleGroupName"
          redirect-route-name="job-title-group-detail"
        />

        <CompactField
          label="Contract Month"
          v-model="form.contractMonth"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <SingleSelect
          label="Job Title Direct Supervisor"
          v-model="form.jobTitleParentId"
          url="/api/hcadmin/job-titles"
          label-key="name"
          value-key="id"
          placeholder="Search parent job title..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.jobTitleParentName"
        />

        <Dropdown
          label="Responsibility"
          v-model="form.responsibility"
          :options="responsibilityOption"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          required
          column-class="is-6"
          :initial-label="form.responsibility"
        />

        <CompactTextArea
          label="Main Function"
          v-model="form.mainFunction"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <CompactTextArea
          label="Job Title Description"
          v-model="form.description"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <CompactTextArea
          label="Criteria Performance"
          v-model="form.criteriaPerformance"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />
      </div>
    </CollabsibleSection>

    <!-- Other Information -->
    <CollabsibleSection title="Other Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Structure Reference"
          v-model="form.organizationId"
          url="/api/hcadmin/organizations"
          label-key="name"
          value-key="id"
          placeholder="Search structure..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="
            formatNameCodeLabel(form.organizationName, form.organizationCode)
          "
        />

        <SingleSelect
          label="From Grade"
          v-model="form.fromGradeId"
          url="/api/hcadmin/grades"
          label-key="name"
          value-key="id"
          placeholder="Search grade..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.fromGradeName"
        />

        <Dropdown
          label="Subordinate Type"
          v-model="form.subordinateType"
          :options="subordinateOption"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <SingleSelect
          label="To Grade"
          v-model="form.toGradeId"
          url="/api/hcadmin/grades"
          label-key="name"
          value-key="id"
          placeholder="Search grade..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.toGradeName"
        />

        <ToggleButton
          label="Is Sales"
          v-model="form.isSales"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <ToggleButton
          label="Is Field"
          v-model="form.isField"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <Dropdown
          label="Flag Overtime"
          v-model="form.flagOvertime"
          :options="flagOvertimeOption"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- Interaction Information -->
    <CollabsibleSection title="Interaction Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactTextArea
          label="Internal Side"
          v-model="form.internalSide"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="External Side"
          v-model="form.externalSide"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="Internal Interaction Activity"
          v-model="form.internalInteractionActivity"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="External Interaction Activity"
          v-model="form.externalInteractionActivity"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="Internal Frequency"
          v-model="form.internalFrequency"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="External Frequency"
          v-model="form.externalFrequency"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- Minimum Qualification Information -->
    <CollabsibleSection
      title="Minimum Qualification Information"
      :default-open="true"
    >
      <div class="columns is-multiline is-variable is-1">
        <CompactTextArea
          label="Education"
          v-model="form.education"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="Work Experience"
          v-model="form.workExperiences"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="Competence"
          v-model="form.competence"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- System Information -->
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
          label="Last Modified By"
          :name="form.modifiedBy"
          :date="form.modifiedDate"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>
  </AppForm>

  <HistoryTable
    v-if="!isEditMode && form.id"
    type="job_title"
    label="Job Title History"
    :entity-id="form.id"
    :show-divider="true"
    class="mt-3"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import useValidation from '@/composables/validation';

import {
  FlagIncentiveType,
  ResponsibilityType,
  SubordinateType,
  type JobTitleDto,
} from './JobTitle';

import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import ToggleButton from '@/components/~global/ToggleButton.vue';

import AppForm from '@/components/~global/AppForm.vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import { formatNameCodeLabel } from '@/utils/dropdownLabelFormatter';

defineProps<{
  form: JobTitleDto;
  isEditMode: boolean;
  isCreateMode: boolean;
  jobTitleGroupId?: string;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const flagIncentiveOptions = Object.values(FlagIncentiveType).map((value) => ({
  label: value,
  value,
}));

const responsibilityOption = Object.values(ResponsibilityType).map((value) => ({
  label: value,
  value,
}));

const subordinateOption = Object.values(SubordinateType).map((value) => ({
  label: value,
  value,
}));

const route = useRoute();

const isFormJobTitleGroup = computed(() => {
  return !!route.query.jobTitleGroupId;
});

const isDisabled = computed(() => {
  return !!route.query.jobFamilyId;
});

const flagOvertimeOption = [
  {
    label: '0',
    value: 0,
  },
  {
    label: '1',
    value: 1,
  },
  {
    label: '2',
    value: 2,
  },
];
</script>
