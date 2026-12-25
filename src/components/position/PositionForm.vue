<template>
  <AppForm id="position-form" @submit="$emit('submit')">
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Position Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="Position Code"
        v-model="form.code"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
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
        :rules="[required]"
        column-class="is-6"
      />

      <SingleSelect
        label="Organization"
        v-model="form.organizationId"
        url="/api/hcadmin/organizations"
        label-key="name"
        value-key="id"
        placeholder="Type to search organization..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :rules="[required]"
        :initial-label="formatOrganizationLabel(form.organization)"
        redirect-route-name="organization-detail"
      />

      <SingleSelect
        label="Job Title"
        v-model="form.jobTitleId"
        url="/api/hcadmin/job-titles"
        label-key="name"
        value-key="id"
        placeholder="Type to search job title..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :rules="[required]"
        :initial-label="form.jobTitle?.name"
        redirect-route-name="job-title-detail"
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

      <SingleSelect
        label="Position Level (SLA)"
        v-model="form.positionLevelId"
        url="/api/hcadmin/slas"
        label-key="name"
        value-key="id"
        placeholder="Type to search position level..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.positionLevel?.name"
        redirect-route-name="sla-detail"
      />

      <SingleSelect
        label="Direct Position Name"
        v-model="form.parentPositionId"
        url="/api/hcadmin/positions"
        label-key="name"
        value-key="id"
        placeholder="Type to search parent position..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="formatPositionLabel(form.parentPosition)"
        redirect-route-name="position-detail"
      />

      <SingleSelect
        label="MPP"
        v-model="form.mppId"
        url="/api/hcadmin/mpps"
        label-key="name"
        value-key="id"
        placeholder="Type to search MPP..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.mpp?.name"
        redirect-route-name="mpp-detail"
      />

      <CompactField
        label="Letter No."
        v-model="form.letterNo"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <Dropdown
        label="Organization Type"
        v-model="form.organizationType"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="organizationType"
      />

      <CompactTextArea
        label="Remarks"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <SingleSelect
        label="From Grade"
        v-model="form.fromGradeId"
        url="/api/hcadmin/grades"
        label-key="name"
        value-key="id"
        placeholder="Type to search grade..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.fromGrade?.name"
        redirect-route-name="grade-detail"
      />
      <SingleSelect
        label="To Grade"
        v-model="form.toGradeId"
        url="/api/hcadmin/grades"
        label-key="name"
        value-key="id"
        placeholder="Type to search grade..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.toGrade?.name"
        redirect-route-name="grade-detail"
      />
      <CompactTextArea
        label="Position Job Description"
        v-model="form.positionJobDescription"
        :disabled="!isEditMode"
        column-class="is-12"
      />
      <ToggleButton
        label="Is Position Used"
        v-model="form.isPositionUsed"
        :disabled="!isEditMode"
        column-class="is-6"
      />
      <ToggleButton
        label="Is Commission Used"
        v-model="form.isCommission"
        :disabled="!isEditMode"
        column-class="is-6"
      />
      </div>
    </CollabsibleSection>
    <CollabsibleSection
      v-if="!isEditMode"
      title="System Information"
      :default-open="false"
    >
      <div class="columns is-multiline is-variable is-1">
        <SystemInfo label="Created By" :name="form.createdBy" :date="form.createdDate" column-class="is-6" />
        <SystemInfo label="Modified By" :name="form.modifiedBy" :date="form.modifiedDate" column-class="is-6" />
      </div>
    </CollabsibleSection>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="organization"
    label="Position History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import ToggleButton from '@/components/~global/ToggleButton.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';

import type { Position } from './position';
import { OrganizationType } from './organization/organization';
import HistoryTable from '../history/HistoryTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import {
  formatOrganizationLabel,
  formatPositionLabel,
} from '@/utils/dropdownLabelFormatter';

const props = defineProps<{
  form: Position;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const organizationType = Object.values(OrganizationType).map((value) => ({
  label: value,
  value,
}));

const { required } = useValidation();
</script>
