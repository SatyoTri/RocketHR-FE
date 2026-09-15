import { api } from '@/boot/axios';
import type { ReportFolder } from '@/components/report/folder/report-folder';
import type { DefaultResponse } from '@/types/response';
import { ReportItem } from './report';

export async function fetchMyReportFolders(): Promise<ReportFolder[]> {
  try {
    const response = await api.get<DefaultResponse<ReportFolder[]>>(
      '/api/hcadmin/report-folders/my-folders'
    );
    return response.data || [];
  } catch (error) {
    console.error('Failed to fetch user report folders', error);
    return [];
  }
}

export async function fetchReportsByFolderId(
  folderId: string
): Promise<ReportItem[]> {
  try {
    const response = await api.get<DefaultResponse<ReportItem[]>>(
      `/api/hcadmin/report-folders/${folderId}/reports`
    );
    return response.data || [];
  } catch (error) {
    console.error(`Failed to fetch reports for folder ${folderId}`, error);
    return [];
  }
}
