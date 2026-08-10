<template>
  <AppForm id="job-title-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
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
        label="Name"
        v-model="form.name"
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
        placeholder="Type to search job title group..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode || !isCreateMode || isFormJobTitleGroup"
        :rules="[required]"
        :initial-label="form.jobTitleGroupName"
        redirect-route-name="job-title-group-detail"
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
        :rules="[required]"
        :initial-label="form.jobFamilyName"
        redirect-route-name="job-family-detail"
      />

      <CompactTextArea
        label="Main Function"
        v-model="form.mainFunction"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactTextArea
        label="Description"
        v-model="form.description"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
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
        :rules="[required]"
      />

      <DatePicker
        label="Start Date"
        v-model="form.startDate"
        :disabled="!isEditMode"
        required
        column-class="is-3"
        :rules="[required]"
      />

      <DatePicker
        label="End Date"
        v-model="form.endDate"
        :disabled="!isEditMode"
        required
        column-class="is-3"
        :rules="[required]"
      />

      <CompactField
        label="Contract Month"
        v-model="form.contractMonth"
        :disabled="!isEditMode"
        column-class="is-3"
        :rules="[required]"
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
        :rules="[required]"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import {
  FlagIncentiveType,
  ResponsibilityType,
  type JobTitleDto,
} from './JobTitle';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import { useRoute } from 'vue-router';
import { computed } from 'vue';
import useValidation from '@/composables/validation';
import CompactField from '@/components/~global/CompactField.vue';
import DatePicker from '@/components/~global/DatePicker.vue';

defineProps<{
  form: JobTitleDto;
  isEditMode: boolean;
  isCreateMode: boolean;
  jobTitleGroupId?: string;
}>();

const { required } = useValidation();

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
