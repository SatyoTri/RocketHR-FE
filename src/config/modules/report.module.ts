import { fetchMyReportFolders } from '@/composables/report/folder';
import { ModuleConfig } from './types';
import { buildFolderSidebarTree } from '@/composables/report/folder-tree';
import { useReportFolderStore } from '@/stores/report/report-store';

export const reportModule: ModuleConfig = {
  key: 'report',
  title: 'Report',
  description: 'Process Report Data',
  icon: 'fas fa-money-check-alt',
  basePath: '/report',
  sidebar: [
    {
      label: 'Report Folder',
      icon: 'fas fa-briefcase',
      to: '/report/report-folder',
      permission: 'report.report-folder.view',
      children: [],
    },
    {
      label: 'Report List',
      icon: 'fas fa-briefcase',
      to: '/report/report-list',
      permission: 'report.report.view',
      children: [],
    },
  ],

  loadSidebar: async () => {
    const folderStore = useReportFolderStore();

    await folderStore.fetchFolders();

    return buildFolderSidebarTree(folderStore.folders);
  },
};
