import { api } from '@/boot/axios';
import type { Employee } from './Employee';
import type { DefaultResponse } from '@/types/response';

export const MAX_EMPLOYEE_PHOTO_SIZE_MB = 1;
export const MAX_EMPLOYEE_PHOTO_SIZE_BYTES =
  MAX_EMPLOYEE_PHOTO_SIZE_MB * 1024 * 1024;

export async function uploadEmployeePhoto(
  employeeId: string,
  photoFile: File
): Promise<Employee> {
  if (photoFile.size > MAX_EMPLOYEE_PHOTO_SIZE_BYTES) {
    throw new Error(
      `Photo profile size exceeds the maximum limit of ${MAX_EMPLOYEE_PHOTO_SIZE_MB}MB.`
    );
  }

  const formData = new FormData();
  formData.append('photoProfile', photoFile);

  const response = await api.post<DefaultResponse<Employee>>(
    `/api/hcadmin/employees/${encodeURIComponent(employeeId)}/photo-profile`,
    formData
  );

  return response.data;
}
