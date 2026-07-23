export interface Role {
  id: string;
  name: string;
  permissionIds?: string[];
}

export interface Permission {
  id: string;
  name: string;
  code: string;
}

export interface ModuleApiResponse {
  statusCode: number;
  status: string;
  message: string;
  data: ModuleData[];
}

export interface Menu {
  menu: string;
  permissions: Permission[];
}

export interface ModuleData {
  module: string;
  menus: Menu[];
}
export interface RolePermission {
  id: string;
  roleId: string;
  permissionId: string;
}
