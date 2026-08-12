<template>
  <AppForm id="mpp-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="MPP Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <CompactField
        label="MPP Type"
        v-model="form.type"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <SingleSelect
        label="Company Office"
        v-model="form.companyOfficeId"
        url="/api/hcadmin/work-locations"
        label-key="name"
        value-key="id"
        placeholder="Type to search company office..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :rules="[required]"
        :initial-label="form.companyOffice?.name"
      />

      <SingleSelect
        label="Position Group"
        v-model="form.positionGroupId"
        url="/api/hcadmin/position-groups"
        label-key="name"
        value-key="id"
        placeholder="Type to search position group..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :rules="[required]"
        :initial-label="form.positionGroup?.name"
      />

      <SingleSelect
        label="PIC Position"
        v-model="form.picPositionId"
        url="/api/hcadmin/positions"
        label-key="name"
        value-key="id"
        placeholder="Type to search PIC position..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :rules="[required]"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import type { MPP } from './mpp'; // Sesuaikan lokasi import jika beda

const props = defineProps<{
  form: MPP;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
