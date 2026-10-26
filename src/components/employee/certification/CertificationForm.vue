<template>
  <AppForm id="certification-form" @submit="$emit('submit')">
    <!-- 1. Certification Information -->
    <CollabsibleSection title="Certification Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Full Name"
          v-model="form.employeeId"
          url="/api/hcadmin/employees"
          label-key="name"
          value-key="id"
          placeholder="Type to search employees..."
          column-class="is-12"
          :searchable="true"
          :disabled="!isEditMode || isLocked"
          :required="false"
          :initial-label="form.employeeName"
          :rules="[required]"
        />

        <CompactField
          label="Certification Name"
          v-model="form.name"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <CompactField
          label="Principle"
          v-model="form.principle"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Certification No."
          v-model="form.no"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Certification Type"
          v-model="form.type"
          :disabled="!isEditMode"
          required
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- 2. Certification Validity -->
    <CollabsibleSection title="Certification Validity" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <DatePicker
          label="Certication Date"
          v-model="form.date"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="Expired Date"
          v-model="form.expired"
          type="date"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- 3. Supporting Documents -->
    <CollabsibleSection title="Supporting Documents" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactFileUpload
          label="Certification File"
          :file="selectedFile"
          :file-path="form.filePath"
          :disabled="!isEditMode"
          modal-title="Upload Certification File"
          modal-subtitle="Select the certification file to upload."
          column-class="is-12"
          @update:file="handleFileChange"
        />

        <CompactTextArea
          label="Certification Description"
          v-model="form.description"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>
  </AppForm>

  <HistoryTable
    v-if="!isEditMode && form.id"
    type="employee"
    label="Certification History"
    :entity-id="form.id"
    :show-divider="true"
    class="mt-6"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CompactFileUpload from '@/components/~global/CompactFileUpload.vue';
import CollabsibleSection from '../employee-detail/CollabsibleSection.vue';
import type { CertificationDto } from './certification';

const { required } = useValidation();

const emit = defineEmits<{
  (event: 'submit'): void;
  (event: 'update:file', file: File | null): void;
}>();

defineProps<{
  form: CertificationDto;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();

const selectedFile = ref<File | null>(null);

const handleFileChange = (file: File) => {
  selectedFile.value = file;
  emit('update:file', file);
};
</script>

<style scoped></style>
