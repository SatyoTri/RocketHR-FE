import { defineStore } from 'pinia';
import { ref } from 'vue';
import { fetchMyReportFolders } from '@/composables/report/folder';
import { ReportFolder } from '@/components/report/folder/report-folder';

export const useReportFolderStore = defineStore('reportFolder', () => {
  const folders = ref<ReportFolder[]>([]);
  const loading = ref(false);

  const fetchFolders = async () => {
    loading.value = true;

    try {
      folders.value = await fetchMyReportFolders();
    } finally {
      loading.value = false;
    }
  };

  return {
    folders,
    loading,
    fetchFolders,
  };
});
