<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Element Value Code List</h1>
        </div>
      </div>

      <div class="level-right">
        <!-- Optional placeholder/spacing if needed -->
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search Element Value Code..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="payroll.element-value-code.create"
          >
            Add Element Value Code
          </Button>
        </div>
      </div>
    </div>

    <ElementValueTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import ElementValueTable from '@/components/payroll/element-value-code/ElementValueTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'element-value-code-create' });

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<typeof ElementValueTable> | null>(
  null
);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
