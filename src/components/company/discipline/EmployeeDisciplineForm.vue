<template>
  <AppForm id="employee-discipline-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isCreateMode"
        label="Letter No"
        v-model="form.letterNo"
        :disabled="true"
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
      />

      <CompactField
        label="Input Date"
        type="date"
        v-model="form.inputDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Validation Date"
        type="date"
        v-model="form.validationDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Start Date"
        type="date"
        v-model="form.startDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="End Date"
        type="date"
        v-model="form.endDate"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Validate By"
        v-model="form.validateBy"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactTextArea
        label="Violation Type"
        v-model="form.violationType"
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
import type { EmployeeDiscipline } from './discipline';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';

defineProps<{
  form: EmployeeDiscipline;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
