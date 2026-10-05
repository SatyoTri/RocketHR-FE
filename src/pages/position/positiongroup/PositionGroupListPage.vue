<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Position Group List</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="position.position-group.create"
          >
            Add Position Group
          </Button>
        </div>
      </div>
    </div>

    <PositionGroupTable
      ref="tableComponentRef"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import PositionGroupTable from '@/components/position/position-group/PositionGroupTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'position-group-create' });

const searchKeyword = ref('');
</script>
