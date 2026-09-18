<template>
  <AppForm id="cost-center-form" @submit="$emit('submit')">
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
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="Display Order"
        type="number"
        v-model.number="form.displayOrder"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <ToggleButton
        label="Show on Report"
        v-model="form.showOnReport"
        :disabled="!isEditMode"
        column-class="is-6"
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
    type="organization"
    label="Company History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import ToggleButton from '@/components/~global/ToggleButton.vue';
import type { CostCenter } from './cost-center';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

const { required } = useValidation();

defineProps<{
  form: CostCenter;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
</script>
