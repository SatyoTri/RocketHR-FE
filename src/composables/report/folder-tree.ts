import { ModuleMenuItem } from '@/config/modules';
import type { ExtendedReportFolder } from '@/stores/report/report-store';
import { Folder, Page } from '@iconoir/vue';

// 1. Impor komponen ikon dari Iconoir (sesuaikan dengan framework Anda: iconoir-react atau iconoir-vue)

export function buildFolderSidebarTree(
  folders: ExtendedReportFolder[]
): ModuleMenuItem[] {
  return folders.map((folder) => {
    const reportChildren: ModuleMenuItem[] = (folder.reports || []).map(
      (report) => ({
        label: report.name || report.title || 'Untitled Report',
        icon: Page, // 2. Gunakan referensi komponen, bukan string
        to: `/report/${report.id}/report-definition`,
      })
    );

    return {
      label: folder.name || 'Folder',
      icon: Folder, // 2. Gunakan referensi komponen, bukan string
      to: `/report/report-folder/${folder.id}`,
      children: reportChildren,
    };
  });
}
