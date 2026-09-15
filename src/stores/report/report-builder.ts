import { defineStore } from 'pinia';
import { ref } from 'vue';

import type { ReportField } from '@/components/report/report-builder/report-builder';

export const useReportBuilderStore = defineStore('reportBuilder', () => {
  const selectedFields = ref<ReportField[]>([]);

  const clear = () => {
    selectedFields.value = [];
  };

  return {
    selectedFields,
    clear,
  };
});
