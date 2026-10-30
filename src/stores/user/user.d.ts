import { Employee } from '@/components/employee/Employee';
import { JobTitleDto } from '@/components/position/job-title/JobTitle';

export interface UserDto {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  userId: string;
  profileImageUrl?: string;
  userType: string;
  employeeNumber?: string;
  department?: string;
  position?: string;
  address?: string;
  birthDate?: string;
  joinDate?: string;
  employee?: Employee;
  username?: string;
  jobTitle?: JobTitleDto;
}

export interface PermissionDto {
  id: string;
  code: string;
}
