<template>
  <AppForm id="employment-form" @submit="$emit('submit')">
    <CollabsibleSection title="Employment Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Employment No"
          v-model="form.name"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <SingleSelect
          label="Full Name"
          v-model="form.employeeId"
          url="/api/hcadmin/employees"
          label-key="name"
          value-key="employeeId"
          placeholder="Type to search employee..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.employee?.name"
          :rules="[required]"
          redirect-route-name="employee-detail"
        />

        <CompactField
          label="Employee ID E-Star"
          v-model="form.employeeIdEstar"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <SingleSelect
          label="Company Name"
          v-model="form.legalEntityId"
          url="/api/hcadmin/companies"
          label-key="name"
          value-key="id"
          placeholder="Type to search company..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.legalEntity?.name"
          :rules="[required]"
          redirect-route-name="company-detail"
        />

        <SingleSelect
          label="Company Name OS"
          v-model="form.companyOsId"
          url="/api/hcadmin/companyos"
          label-key="name"
          value-key="id"
          placeholder="Select company OS"
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.companyOs?.name"
          :rules="[required]"
        />

        <Dropdown
          label="Employee Status"
          v-model="form.employeeStatus"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="employeeStatusOptions"
          :initial-label="form.employeeStatus"
          :rules="[required]"
        />

        <DatePicker
          label="Effective Date"
          v-model="form.effectiveDate"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <DatePicker
          label="Official End Date"
          v-model="form.officialEndDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <Dropdown
          label="Development Program"
          v-model="form.developmentProgram"
          :disabled="!isEditMode"
          column-class="is-6"
          :initial-label="form.developmentProgram"
          :options="developmentProgramOptions"
        />

        <CompactField
          v-if="!isEditMode"
          label="Length Of Service"
          v-model="form.lengthOfService"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="Remark"
          v-model="form.remark"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CheckBox
          label="Eligible For Hire"
          type="checkbox"
          v-model="form.eligibleForHire"
          :disabled="!isEditMode"
          column-class="is-3"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Additional Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <DatePicker
          label="Start Date Contract"
          v-model="form.startDateContract"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="End Date Contract"
          v-model="form.endDateContract"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="End Date Probation"
          v-model="form.endDateProbationDate"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Termination Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <Dropdown
          label="Resignation Code"
          v-model="form.resignationCode"
          :disabled="!isEditMode"
          column-class="is-6"
          :options="resignationCodeOptions"
          :initial-label="form.resignationCode"
        />

        <Dropdown
          label="Reason Code"
          v-model="form.reasonCode"
          :disabled="!isEditMode || !form.resignationCode"
          column-class="is-6"
          :options="reasonCodeOptions"
          :initial-label="form.reasonCode"
        />

        <Dropdown
          label="Severance Type"
          v-model="form.severanceType"
          :disabled="!isEditMode || !isPerjanjianBersama"
          column-class="is-12"
          :options="severanceTypeOptions"
          :initial-label="form.severanceType"
        />

        <DatePicker
          label="Termination Date"
          v-model="form.terminationDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="Pay Thru Date"
          v-model="form.payThruDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="Termination Notes"
          v-model="form.terminationNotes"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Aggreement Letter" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Letter No"
          v-model="form.letterNo"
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
        <CompactField
          label="Page Report"
          v-model="form.pageReport"
          type="number"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
      <HistoryTable
        v-if="!isEditMode && form.id"
        type="employment"
        label="Employment History"
        :entity-id="form.id"
        :show-divider="true"
      />
    </CollabsibleSection>
  </AppForm>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import CheckBox from '@/components/~global/CheckBox.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

import useValidation from '@/composables/validation';

import {
  DevelopmentProgram,
  EmployeeStatus,
  ReasonCode,
  reasonCodeByResignationCode,
  ResignationCode,
  SeveranceType,
  type Employment,
} from './employment';
import HistoryTable from '../history/HistoryTable.vue';

const props = defineProps<{
  form: Employment;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();

const resignationCodeOptions = Object.values(ResignationCode).map((value) => ({
  label: value,
  value,
}));

const developmentProgramOptions = Object.values(DevelopmentProgram).map(
  (value) => ({
    label: value,
    value,
  })
);

const employeeStatusOptions = Object.values(EmployeeStatus).map((value) => ({
  label: value,
  value,
}));

const reasonCodeOptions = computed(() => {
  if (!props.form.resignationCode) {
    return [];
  }

  const reasonCodes =
    reasonCodeByResignationCode[props.form.resignationCode] ?? [];

  return reasonCodes.map((value) => ({
    label: value,
    value,
  }));
});

const severanceTypeOptions = computed(() => {
  if (props.form.reasonCode !== ReasonCode.PERJANJIAN_BERSAMA) {
    return [];
  }

  return Object.values(SeveranceType).map((value) => ({
    label: value,
    value,
  }));
});

const isPerjanjianBersama = computed(
  () => props.form.reasonCode === ReasonCode.PERJANJIAN_BERSAMA
);
</script>
