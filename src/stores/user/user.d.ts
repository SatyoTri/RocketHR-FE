import { Employee } from '@/components/employee/Employee';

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
}

export interface PermissionDto {
  id: string;
  code: string;
}
