<template>
  <AppForm id="report-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <SingleSelect
        label="Report Folder"
        v-model="form.folderId"
        url="/api/hcadmin/report-folders"
        label-key="name"
        value-key="id"
        placeholder="Select Report Folder (Optional)..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.folder?.name"
        clearable
      />

      <CompactField
        label="Report Name"
        v-model="form.name"
        :disabled="!isEditMode"
        column-class="is-12"
        required
      />

      <SingleSelect
        label="Data Source"
        v-model="form.dataSourceId"
        :disabled="!isEditMode"
        column-class="is-6"
        url="/api/hcadmin/reports/model-metadata/entities"
        label-key="name"
        value-key="id"
        placeholder="Select Report Folder (Optional)..."
        :searchable="true"
        :initial-label="form.name"
      />
      <!-- 
      <CompactField
        label="Status"
        v-model="form.status"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactTextArea
        label="Description"
        v-model="form.description"
        :disabled="!isEditMode"
        column-class="is-12"
      /> -->

      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Last Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { Report } from './report';

defineProps<{
  form: Report;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);
</script>
