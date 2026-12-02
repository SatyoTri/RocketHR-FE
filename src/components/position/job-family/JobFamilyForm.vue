<template>
  <AppForm id="job-family-form" @submit="$emit('submit')">
    <!-- General Information -->
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Name"
          v-model="form.name"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <CompactTextArea
          label="Description"
          v-model="form.description"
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
    label="Job Family History"
    :entity-id="form.id"
    :show-divider="true"
    class="mt-3"
  />
</template>

<script setup lang="ts">
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import type { JobFamily } from './job-family';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

defineProps<{
  form: JobFamily;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
