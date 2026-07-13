<template>
  <section>
    <div class="level mb-4">
      <div class="level-left">
        <div>
          <h1 class="title is-5 mb-1">Employee List</h1>

          <p class="is-size-7 has-text-grey">Manage employee information</p>
        </div>
      </div>

      <div class="level-right">
        <button class="button is-link is-small">
          <span class="icon">
            <i class="fas fa-plus"></i>
          </span>

          <span>Add Employee</span>
        </button>
      </div>
    </div>

    <div class="box p-0">
      <div class="table-container">
        <table class="table is-fullwidth is-hoverable is-size-7 mb-0">
          <thead>
            <tr class="has-background-light">
              <th>No</th>
              <th>Employee Name</th>
              <th>Position</th>
              <th>Department</th>
              <th>Status</th>
              <th class="has-text-centered">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="(employee, index) in paginatedEmployees"
              :key="employee.id"
            >
              <th>
                {{ startIndex + index + 1 }}
              </th>

              <td class="has-text-weight-medium">
                {{ employee.name }}
              </td>

              <td>
                {{ employee.position }}
              </td>

              <td>
                {{ employee.department }}
              </td>

              <td>
                <span
                  class="tag is-success is-light"
                  v-if="employee.status === 'Active'"
                >
                  Active
                </span>

                <span class="tag is-warning is-light" v-else>
                  {{ employee.status }}
                </span>
              </td>

              <td class="has-text-centered">
                <button class="button is-small is-light">View</button>
              </td>
            </tr>
          </tbody>

          <tfoot>
            <tr>
              <th colspan="6">
                <div
                  class="is-flex is-justify-content-space-between is-align-items-center"
                >
                  <span class="has-text-grey is-size-7">
                    Showing
                    {{ startIndex + 1 }}
                    -
                    {{ endIndex }}
                    of
                    {{ totalElements }}
                  </span>

                  <div class="buttons has-addons">
                    <button
                      class="button is-small"
                      :disabled="page === 1"
                      @click="prevPage"
                    >
                      Previous
                    </button>

                    <button class="button is-small is-static">
                      {{ page }}
                    </button>

                    <button
                      class="button is-small"
                      :disabled="page === totalPages"
                      @click="nextPage"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

interface Employee {
  id: number;

  name: string;

  position: string;

  department: string;

  status: string;
}

const employees: Employee[] = [
  {
    id: 1,
    name: 'Ayu Pratiwi',
    position: 'Senior Engineer',
    department: 'Engineering',
    status: 'Active',
  },

  {
    id: 2,
    name: 'Bima Santoso',
    position: 'HR Manager',
    department: 'Human Resource',
    status: 'Active',
  },

  {
    id: 3,
    name: 'Citra Lestari',
    position: 'Finance Analyst',
    department: 'Finance',
    status: 'On Leave',
  },

  {
    id: 4,
    name: 'Dimas Putra',
    position: 'Backend Developer',
    department: 'Engineering',
    status: 'Active',
  },

  {
    id: 5,
    name: 'Eka Saputra',
    position: 'UI Designer',
    department: 'Product',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Eka Saputra',
    position: 'UI Designer',
    department: 'Product',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Eka Saputra',
    position: 'UI Designer',
    department: 'Product',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Eka Saputra',
    position: 'UI Designer',
    department: 'Product',
    status: 'Active',
  },
];

const page = ref(1);

const size = ref(5);

const totalElements = computed(() => employees.length);

const totalPages = computed(() => {
  return Math.ceil(totalElements.value / size.value);
});

const startIndex = computed(() => {
  return (page.value - 1) * size.value;
});

const endIndex = computed(() => {
  return Math.min(startIndex.value + size.value, totalElements.value);
});

const paginatedEmployees = computed(() => {
  return employees.slice(startIndex.value, endIndex.value);
});

const nextPage = () => {
  if (page.value < totalPages.value) {
    page.value++;
  }
};

const prevPage = () => {
  if (page.value > 1) {
    page.value--;
  }
};

const statusClass = (status: string) => {
  if (status === 'On Leave') {
    return 'status-warning';
  }

  return 'status-active';
};
</script>
