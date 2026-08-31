<template>
  <AppForm id="fkp-header-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="No FKP"
        v-model="form.requestNo"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactField
        label="Job Description"
        v-model="form.jobdescr"
        :disabled="!isEditMode"
        column-class="is-12"
        :rules="[required]"
      />

      <CompactField
        label="Reason Type"
        v-model="form.additionalReasonType"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactField
        label="Remark"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactField
        label="Close Remark"
        v-model="form.closeRemark"
        :disabled="!isEditMode"
        column-class="is-12"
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
        :initial-label="form.position?.name"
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

      <CompactField
        label="FKP Status"
        v-model="form.status"
        :disabled="!isEditMode"
        column-class="is-6"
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

      <CompactField
        label="To Employee Status"
        v-model="form.toEmployeeStatus"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <DatePicker
        label="Closed Date"
        type="date"
        v-model="form.closedDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="SLA Target Days"
        v-model="form.slaTargetDays"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Min Age"
        v-model="form.minAge"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Max Age"
        v-model="form.maxAge"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Gender ID"
        v-model="form.genderId"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Experience"
        v-model="form.experience"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="MPP Final"
        v-model="form.mppFinal"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="MPE Final"
        v-model="form.mpeFinal"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Total MPP Now"
        v-model="form.totalMppNow"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Total Existing Now"
        v-model="form.totalExistingNow"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
      />

      <CompactField
        label="Skill"
        v-model="form.skill"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { FkpHeader } from './fkp-header';

defineProps<{
  form: FkpHeader;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
