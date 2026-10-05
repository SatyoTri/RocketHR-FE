<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Certification List</h1>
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
            permission="employee.certification.create"
          >
            Add Certification
          </Button>
        </div>
      </div>
    </div>

    <CertificationTable
      ref="tablecomponentRef"
      :search-keyword="searchKeyword"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import CertificationTable from '@/components/employee/certification/CertificationTable.vue';

const router = useRouter();
const goCreate = () => router.push({ name: 'certification-create' });

const searchKeyword = ref('');
</script>
