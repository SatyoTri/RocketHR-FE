<template>
  <div class="columns is-multiline is-variable is-1">
    <SingleSelect
      label="Employee"
      v-model="form.userId"
      url="/api/hcadmin/users"
      label-key="employee.name"
      value-key="id"
      placeholder="Type to search employee..."
      column-class="is-12"
      :searchable="true"
      :disabled="!isEditMode"
      :initial-label="form.user?.employee?.name"
    />
    <MultipleSelect
      label="Role"
      v-model="form.roleIds"
      url="/api/hcadmin/roles"
      label-key="name"
      value-key="id"
      placeholder="Type to search role..."
      column-class="is-12"
      :searchable="true"
      :disabled="!isEditMode"
      :initial-options="form.roles"
    />
  </div>
</template>

<script setup lang="ts">
import MultipleSelect from '../~global/MultipleSelect.vue';
import SingleSelect from '../~global/SingleSelect.vue';
import type { UserRole } from './user-role';

defineProps<{
  form: UserRole;
  isEditMode: boolean;
}>();
</script>
