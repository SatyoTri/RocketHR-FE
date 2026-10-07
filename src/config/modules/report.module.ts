import { ModuleConfig } from './types';
import { buildFolderSidebarTree } from '@/composables/report/folder-tree';
import { useReportFolderStore } from '@/stores/report/report-store';

import { Reports, Folder, Page } from '@iconoir/vue';

export const reportModule: ModuleConfig = {
  key: 'report',
  title: 'Report',
  description: 'Process Report Data',
  icon: Reports,
  basePath: '/report',

  sidebar: [
    {
      label: 'Report Folder',
      icon: Folder,
      to: '/report/report-folder',
      permission: 'report.report-folder.view',
      children: [],
    },
    {
      label: 'Report List',
      icon: Page,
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
