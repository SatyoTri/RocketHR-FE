import { ModuleMenuItem } from '@/config/modules';
import type { ExtendedReportFolder } from '@/stores/report/report-store';

export function buildFolderSidebarTree(
  folders: ExtendedReportFolder[]
): ModuleMenuItem[] {
  return folders.map((folder) => {
    const reportChildren: ModuleMenuItem[] = (folder.reports || []).map(
      (report) => ({
        label: report.name || report.title || 'Untitled Report',
        icon: 'fas fa-file-alt',
        to: `/report/${report.id}/report-definition`,
      })
    );

    return {
      label: folder.name || 'Folder',
      icon: 'fas fa-folder',
      to: `/report/report-folder/${folder.id}`,
      children: reportChildren,
    };
  });
}
