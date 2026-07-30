<template>
  <DetailTabsLayout :config="tabsConfig" />
</template>

<script setup lang="ts">
import DetailTabsLayout from '@/components/~global/DetailTabsLayout.vue';
import { employeeDetailTabs } from '@/config/detail-tabs/employee-detail.tabs';

const tabsConfig = employeeDetailTabs;
</script>
