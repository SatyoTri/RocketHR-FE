import { UserDto } from '@/stores/user/user';
import { Role } from '../role/role';

export interface UserRole {
  id?: string;
  roleId?: string;
  role?: Role;
  userId: string;
  user?: UserDto;
  roleIds: string[];
  roles?: Role[];
}
