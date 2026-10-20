import { api } from '@/boot/axios';
import type { Employee } from './Employee';
import type { DefaultResponse } from '@/types/response';

export async function uploadEmployeePhoto(
  employeeId: string,
  photoFile: File
): Promise<Employee> {
  const formData = new FormData();
  formData.append('photoProfile', photoFile);

  const response = await api.post<DefaultResponse<Employee>>(
    `/api/hcadmin/employees/${encodeURIComponent(employeeId)}/photo-profile`,
    formData
  );

  return response.data;
}
