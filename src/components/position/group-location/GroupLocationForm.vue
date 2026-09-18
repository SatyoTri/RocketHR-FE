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

      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      ></SystemInfo>

      <SystemInfo
        v-if="!isEditMode"
        label="Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      ></SystemInfo>
    </div>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="work_location"
    label="Work Location History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue'; // Import SingleSelect
import type { GroupLocation } from './group-location';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

const { required } = useValidation();

defineProps<{
  form: GroupLocation;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
</script>
