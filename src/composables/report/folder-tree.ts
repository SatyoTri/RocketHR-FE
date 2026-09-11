import type { ReportFolder } from '@/components/report/folder/report-folder';
import type { ModuleMenuItem } from '@/config/modules';

export function buildFolderSidebarTree(
  folders: ReportFolder[],
  parentId: string | null = null
): ModuleMenuItem[] {
  return folders
    .filter(
      (folder) =>
        folder.parentId === parentId || (!parentId && !folder.parentId)
    )
    .filter(
      (folder): folder is ReportFolder & { name: string } => !!folder.name
    )
    .map((folder) => ({
      label: folder.name,
      icon: 'fas fa-folder',
      to: `/report/folder/${folder.id}`,
      children: buildFolderSidebarTree(folders, folder.id),
    }));
}
