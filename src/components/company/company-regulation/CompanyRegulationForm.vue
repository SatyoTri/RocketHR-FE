<template>
  <AppForm id="company-regulation-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <SingleSelect
        label="Discipline"
        v-model="form.disciplineId"
        url="/api/hcadmin/set-disciplines"
        label-key="name"
        value-key="id"
        placeholder="Type to search discipline..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.discipline?.name"
        redirect-route-name="set-discipline-detail"
      />

      <CompactField
        label="Pasal"
        v-model="form.pasal"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Ayat"
        v-model="form.ayat"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Huruf"
        v-model="form.huruf"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Poin"
        v-model="form.poin"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="Start Date"
        v-model="form.startDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <DatePicker
        label="End Date"
        v-model="form.endDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactTextArea
        label="Company Regulation"
        v-model="form.companyRegulation"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactTextArea
        label="Company Regulation Description"
        v-model="form.companyRegulationDescription"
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
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { CompanyRegulation } from './company-regulation';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';

defineProps<{
  form: CompanyRegulation;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
