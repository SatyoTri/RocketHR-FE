<template>
  <AppForm id="job-title-group-form" @submit="$emit('submit')">
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Name"
          v-model="form.name"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <CompactField
          label="Record Type"
          v-model="form.recordType"
          :disabled="true"
          column-class="is-6"
        />

        <CompactTextArea
          label="Description"
          v-model="form.description"
          :disabled="!isEditMode"
          column-class="is-12"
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

  <CollabsibleSection
    v-if="!isEditMode"
    title="Job Title Group History"
    :default-open="false"
  >
    <HistoryTable
      v-if="!isEditMode && form.id"
      type="job_title"
      :entity-id="form.id"
      label=""
      :show-divider="true"
      class="mt-3"
  /></CollabsibleSection>
</template>

<script setup lang="ts">
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import type { JobTitleGroup } from './job-title-group';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

defineProps<{
  form: JobTitleGroup;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
