<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Employee List</h1>
        </div>
      </div>

      <Button color="link" size="small" icon-left="fas fa-plus">
        Add Employee
      </Button>
    </div>

    <EmployeeTable />
  </section>
</template>

<script setup lang="ts">
import EmployeeTable from '@/components/employee/EmployeeTable.vue';
import Button from '@/components/~global/Button.vue';
</script>
