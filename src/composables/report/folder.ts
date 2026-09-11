import { api } from '@/boot/axios';
import type { ReportFolder } from '@/components/report/folder/report-folder';
import type { DefaultResponse } from '@/types/response';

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
