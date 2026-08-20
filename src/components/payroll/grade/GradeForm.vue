<template>
  <AppForm id="grade-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-4"
      />

      <CompactField
        label="Display Order"
        v-model="form.displayOrder"
        type="number"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Corporate Title"
        v-model="form.corporateTitle"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <SingleSelect
        label="SLA"
        v-model="form.positionLevelId"
        :disabled="!isEditMode"
        column-class="is-12"
        url="/api/hcadmin/slas"
        label-key="name"
        value-key="id"
        placeholder="select SLA"
        :initial-label="form.positionLevel?.name"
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

      <CompactField
        label="Minimum Pay"
        v-model="form.minimumPay"
        type="number"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Maximum Pay"
        v-model="form.maximumPay"
        type="number"
        :disabled="!isEditMode"
        column-class="is-6"
      />

      <CompactField
        label="Q1 Pay"
        v-model="form.q1"
        type="number"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Mid Pay"
        v-model="form.midPay"
        type="number"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Q3 Pay"
        v-model="form.q3"
        type="number"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactTextArea
        label="Description"
        v-model="form.description"
        :disabled="!isEditMode"
        column-class="is-12"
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
</template>

<script setup lang="ts">
import AppForm from '@/components/~global/AppForm.vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';

import useValidation from '@/composables/validation';
import type { Grade } from './grade';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';

defineProps<{
  form: Grade;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
