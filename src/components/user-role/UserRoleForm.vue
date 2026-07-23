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

    <SingleSelect
      label="Role"
      v-model="form.roleId"
      url="/api/hcadmin/roles"
      label-key="name"
      value-key="id"
      placeholder="Type to search role..."
      column-class="is-12"
      :searchable="true"
      :disabled="!isEditMode"
      :initial-label="form.role?.name"
    />
  </div>
</template>

<script setup lang="ts">
import SingleSelect from '../~global/SingleSelect.vue';
import type { UserRole } from './user-role';

defineProps<{
  form: UserRole;
  isEditMode: boolean;
}>();
</script>
