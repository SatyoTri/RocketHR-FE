<template>
  <AppForm id="set-discipline-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactField
        label="Discipline Level"
        v-model="form.disciplineLevel"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Long Due Date (Month)"
        v-model="form.longDueDateMonth"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Sequence"
        v-model="form.sequence"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactTextArea
        label="Remark"
        v-model="form.remark"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <SingleSelect
        label="Payroll Code"
        v-model="form.settingId"
        url="/api/hcadmin/settings"
        label-key="name"
        value-key="id"
        placeholder="Type to search payroll code..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.setting?.name"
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
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { SetDiscipline } from './set-discipline';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';

defineProps<{
  form: SetDiscipline;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
