<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Tax Location List</h1>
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
            permission="position.tax-location.create"
          >
            Add Tax Location
          </Button>
        </div>
      </div>
    </div>

    <TaxLocationTable ref="tableComponentRef" :search-keyword="searchKeyword" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import TaxLocationTable from '@/components/position/tax-location/TaxLocationTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'tax-location-create' });

const searchKeyword = ref('');
</script>
