<template>
  <AppForm id="fkp-header-form" @submit="$emit('submit')">
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="No FKP"
        v-model="form.requestNo"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactTextArea
        label="Job Description"
        v-model="form.jobdescr"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <Dropdown
        label="Reason Type"
        v-model="form.additionalReasonType"
        :disabled="!isEditMode"
        column-class="is-12"
        :rules="[required]"
        :options="reasonTypeOptions"
      />

      <CompactTextArea
        label="Remark"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactTextArea
        label="Close Remark"
        v-model="form.closeRemark"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <SingleSelect
        label="Position"
        v-model="form.positionId"
        url="/api/hcadmin/positions"
        label-key="name"
        value-key="id"
        placeholder="Type to search position..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="formatPositionLabel(form.position)"
        redirect-route-name="position-detail"
      />

      <SingleSelect
        label="Recruitment PIC"
        v-model="form.recruitmentPicEmploymentId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search request employment..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.recruitmentPicEmployment?.name"
        redirect-route-name="employment-detail"
      />

      <Dropdown
        label="FKP Status"
        v-model="form.status"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="fkpStatusOptions"
      />

      <DatePicker
        label="FKP Transaction Date"
        type="date"
        v-model="form.requestDate"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <DatePicker
        label="OD Assignee Date"
        type="date"
        v-model="form.odAssigneDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Number Of Need"
        v-model="form.nbrNeed"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
        :rules="[required]"
      />

      <CompactField
        label="Available MPP"
        v-model="form.mppAvailable"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <DatePicker
        label="Date Fullfilment"
        type="date"
        v-model="form.fulfillDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <Dropdown
        label="To Employee Status"
        v-model="form.toEmployeeStatus"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="toEmployeeStatusOptions"
      />

      <SingleSelect
        label="Education"
        v-model="form.educationId"
        url="/api/hcadmin/education-maps"
        label-key="descr"
        value-key="id"
        placeholder="Type to search education..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.education?.descr"
      />

      <CompactField
        label="Max Age"
        v-model="form.maxAge"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
        :rules="[required]"
      />

      <Dropdown
        label="Gender"
        v-model="form.genderId"
        :disabled="!isEditMode"
        column-class="is-6"
        :options="genderOptions"
      />

      <CompactField
        label="Experience"
        v-model="form.experience"
        :disabled="!isEditMode"
        numeric-only
        :decimal-places="0"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactTextArea
        label="Skill"
        v-model="form.skill"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactField
        label="Total MPP Now"
        v-model="form.totalMppNow"
        :disabled="!isEditMode"
        column-class="is-4"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Total Existing Now"
        v-model="form.totalExistingNow"
        :disabled="!isEditMode"
        column-class="is-4"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="SLA Target Days"
        v-model="form.slaTargetDays"
        :disabled="!isEditMode"
        column-class="is-4"
        numeric-only
        :decimal-places="0"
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
</template>

<script setup lang="ts">
import AppForm from '@/components/~global/AppForm.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

import useValidation from '@/composables/validation';

import {
  AdditionalReasonType,
  FkpStatus,
  Gender,
  ToEmployeeStatus,
} from './fkp-header';

import type { FkpHeader } from './fkp-header';
import { formatPositionLabel } from '@/utils/dropdownLabelFormatter';

defineProps<{
  form: FkpHeader;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const reasonTypeOptions = Object.values(AdditionalReasonType).map((value) => ({
  label: value,
  value,
}));

const fkpStatusOptions = Object.values(FkpStatus).map((value) => ({
  label: value,
  value,
}));

const genderOptions = Object.values(Gender).map((value) => ({
  label: value,
  value,
}));

const toEmployeeStatusOptions = Object.values(ToEmployeeStatus).map(
  (value) => ({
    label: value,
    value,
  })
);
</script>
