<template>
  <AppForm id="group-location-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="Code"
        v-model="form.code"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Group Level"
        v-model="form.groupLevel"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Description"
        v-model="form.description"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <SingleSelect
        label="Parent Group Location"
        v-model="form.groupLocationParentId"
        url="/api/hcadmin/group-locations"
        label-key="name"
        value-key="id"
        placeholder="Select parent group..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.groupLocationParent?.name"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue'; // Import SingleSelect
import type { GroupLocation } from './group-location';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';

const { required } = useValidation();

defineProps<{
  form: GroupLocation;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
</script>
