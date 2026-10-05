<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Role List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <!-- <div class="level-item mr-3"> -->
        <!-- <EmployeeSearch
            v-model="searchKeyword"
            @search="triggerTableSearch"
          />
        </div> -->
        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
          >
            Add Role
          </Button>
        </div>
      </div>
    </div>

    <RoleTable ref="tableComponentRef" :search-keyword="searchKeyword" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import RoleTable from '@/components/role/RoleTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'role-create' });

const searchKeyword = ref('');
// const tableComponentRef = ref<InstanceType<typeof EmployeeTable> | null>(null);

// const triggerTableSearch = () => {
//   tableComponentRef.value?.refreshTable();
// };
</script>
