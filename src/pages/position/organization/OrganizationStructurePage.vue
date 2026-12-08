<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton fallback-route="/position/organization" />
        <div>
          <h1 class="title is-4 mb-1">Organization Structure</h1>
          <p class="is-size-7 has-text-grey">
            Explore organization hierarchy and reporting lines.
          </p>
        </div>
      </div>

      <div class="level-right">
        <Button
          color="secondary"
          size="small"
          :icon-left-component="List"
          @click="goToList"
        >
          List View
        </Button>
      </div>
    </div>

    <OrganizationStructureDiagram />
  </section>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { List } from '@iconoir/vue';
import BackButton from '@/components/~global/BackButton.vue';
import Button from '@/components/~global/Button.vue';
import OrganizationStructureDiagram from '@/components/position/organization/OrganizationStructureDiagram.vue';

const router = useRouter();

const goToList = () => router.push({ name: 'organization' });
</script>
