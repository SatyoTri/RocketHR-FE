<template>
  <AppForm id="regional-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        label="Regional Name"
        v-model="form.name"
        :disabled="!isEditMode"
        :rules="[required]"
        column-class="is-6"
      />

      <SingleSelect
        label="PIC HC Employment"
        v-model="form.picHcEmploymentId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search PIC HC..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.picHcEmployment?.name"
      />

      <SingleSelect
        label="PIC Kawil Employment"
        v-model="form.picKawilEmploymentId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search PIC Kawil..."
        column-class="is-6"
        :searchable="true"
        :disabled="!isEditMode"
        :initial-label="form.picKawilEmployment?.name"
      />
    </div>
  </AppForm>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import type { Regional } from './regional'; // Sesuaikan lokasi import jika beda
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';

defineProps<{
  form: Regional;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
