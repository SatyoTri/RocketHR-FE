// @/stores/report/report-store.ts
import { defineStore } from 'pinia';
import { ref } from 'vue';
import {
  fetchMyReportFolders,
  fetchReportsByFolderId,
} from '@/composables/report/folder';
import type { ReportFolder } from '@/components/report/folder/report-folder';
import { ReportItem } from '@/composables/report/report';

export interface ExtendedReportFolder extends ReportFolder {
  reports?: ReportItem[];
}

export const useReportFolderStore = defineStore('reportFolder', () => {
  const folders = ref<ExtendedReportFolder[]>([]);
  const loading = ref(false);

  const fetchFolders = async () => {
    loading.value = true;

    try {
      const folderList: ExtendedReportFolder[] = await fetchMyReportFolders();

      const foldersWithReports = await Promise.all(
        folderList.map(async (folder) => {
          const reports = folder.id
            ? await fetchReportsByFolderId(folder.id)
            : [];

          return {
            ...folder,
            reports,
          };
        })
      );

      folders.value = foldersWithReports;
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
