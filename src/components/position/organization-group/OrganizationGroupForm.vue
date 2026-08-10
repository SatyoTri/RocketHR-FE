<template>
  <AppForm id="organization-group-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Organization Group Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <SingleSelect
        label="PIC Recruitment"
        v-model="form.picRecruitmentEmploymentId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search PIC Recruitment..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :required="false"
        :initial-label="form.picRecruitmentName"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import type { OrganizationGroup } from './organization-group';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';

defineEmits(['submit']);

const { required } = useValidation();

defineProps<{
  form: OrganizationGroup;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
</script>
