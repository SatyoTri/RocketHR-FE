<template>
  <div class="columns is-multiline is-variable is-1">
    <Dropdown
      label="Flag Incentive"
      v-model="form.flagIncentive"
      :options="flagIncentiveOptions"
      label-key="label"
      value-key="value"
      :disabled="!isEditMode"
      required
      column-class="is-6"
      :initial-label="form.flagIncentive"
    />

    <CompactField
      label="Name"
      v-model="form.name"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <SingleSelect
      label="Job Title Group"
      v-model="form.jobTitleGroup"
      url="/api/hcadmin/job-title-groups"
      label-key="name"
      value-key="id"
      placeholder="Type to search job title group..."
      column-class="is-6"
      :searchable="true"
      :disabled="!isEditMode || !isCreateMode || isFormJobTitleGroup"
      :required="true"
      :initial-label="form.jobTitleGroupName"
    />

    <SingleSelect
      label="Job Family"
      v-model="form.jobFamilyId"
      url="/api/hcadmin/job-families"
      label-key="name"
      value-key="id"
      placeholder="Type to search job title group..."
      column-class="is-6"
      :searchable="true"
      :disabled="!isEditMode || !isCreateMode || isDisabled"
      :required="true"
      :initial-label="form.jobFamilyName"
    />

    <CompactTextArea
      label="Main Function"
      v-model="form.mainFunction"
      :disabled="!isEditMode"
      required
      column-class="is-6"
    />

    <CompactTextArea
      label="Description"
      v-model="form.description"
      :disabled="!isEditMode"
      column-class="is-6"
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
      label="Criteria Performance"
      v-model="form.criteriaPerformance"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="Start Date"
      v-model="form.startDate"
      :disabled="!isEditMode"
      type="date"
      required
      column-class="is-3"
    />

    <CompactField
      label="End Date"
      v-model="form.endDate"
      type="date"
      :disabled="!isEditMode"
      required
      column-class="is-3"
    />

    <CompactField
      label="Contract Month"
      v-model="form.contractMonth"
      :disabled="!isEditMode"
      required
      column-class="is-3"
    />

    <Dropdown
      label="Flag Overtime"
      v-model="form.flagOvertime"
      :options="flagOvertimeOption"
      label-key="label"
      value-key="value"
      :disabled="!isEditMode"
      required
      column-class="is-3"
      :initial-label="form.flagOvertime"
    />
  </div>
</template>

<script setup lang="ts">
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import {
  FlagIncentiveType,
  ResponsibilityType,
  type JobTitleDto,
} from './JobTitle';
import CompactField from '@/components/~global/CompactField.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import { useRoute } from 'vue-router';
import { computed } from 'vue';

defineProps<{
  form: JobTitleDto;
  isEditMode: boolean;
  isCreateMode: boolean;
  jobTitleGroupId?: string;
}>();

const flagIncentiveOptions = Object.values(FlagIncentiveType).map((value) => ({
  label: value,
  value,
}));

const responsibilityOption = Object.values(ResponsibilityType).map((value) => ({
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
