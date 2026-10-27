<template>
  <DetailTabsLayout :config="tabsConfig" />
</template>

<script setup lang="ts">
import DetailTabsLayout from '@/components/~global/DetailTabsLayout.vue';
import { employmentDetailTabs } from '@/config/detail-tabs/employement-detail.tab';

const tabsConfig = employmentDetailTabs;
</script>
