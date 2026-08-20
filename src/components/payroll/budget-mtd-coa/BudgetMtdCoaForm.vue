<template>
  <AppForm id="budget-mtd-coa-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isEditMode"
        label="Name"
        v-model="form.name"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <CompactField
        label="COA"
        v-model="form.coa"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactField
        label="Budget Year"
        v-model="form.budgetYear"
        :disabled="!isEditMode"
        column-class="is-6"
        :rules="[required]"
      />

      <CompactTextArea
        label="Keterangan"
        v-model="form.keterangan"
        :disabled="!isEditMode"
        column-class="is-12"
        :rules="[required]"
      />

      <CompactField
        label="January"
        v-model="form.january"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        label="February"
        v-model="form.february"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        label="March"
        v-model="form.march"
        type="number"
        :disabled="!isEditMode"
        number-format
        column-class="is-3"
      />

      <CompactField
        label="April"
        v-model="form.april"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        label="May"
        v-model="form.may"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        label="June"
        v-model="form.june"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        label="July"
        v-model="form.july"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        label="August"
        v-model="form.august"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        label="September"
        v-model="form.september"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        label="October"
        v-model="form.october"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        label="November"
        v-model="form.november"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        label="December"
        v-model="form.december"
        type="number"
        :disabled="!isEditMode"
        column-class="is-3"
        number-format
      />

      <CompactField
        v-if="!isEditMode"
        label="Total"
        v-model="form.total"
        type="number"
        :disabled="!isEditMode"
        column-class="is-12"
        number-format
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

import useValidation from '@/composables/validation';
import type { BudgetMtdCoa } from './budget-mtd-coa';
import SystemInfo from '@/components/~global/SystemInfo.vue';

defineProps<{
  form: BudgetMtdCoa;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
