<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">MPP List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search MPP..."
          />
        </div>

        <div class="level-item mr-2">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-file-import"
            @click="goImport"
            permission="position.mpp.view"
          >
            Import MPP
          </Button>
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="position.mpp.create"
          >
            Add MPP
          </Button>
        </div>
      </div>
    </div>

    <MppTable ref="tableComponentRef" :search-keyword="searchKeyword" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import MppTable from '@/components/position/mpp/MppTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'mpp-create' });
const goImport = () => router.push({ name: 'mpp-import' });

const searchKeyword = ref('');

const tableComponentRef = ref<InstanceType<typeof MppTable> | null>(null);
const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};
</script>
