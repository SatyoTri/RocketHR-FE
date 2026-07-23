import 'vue-router';

// Augment vue-router's RouteMeta for typed meta fields
declare module 'vue-router' {
  interface RouteMeta {
    /** Is this route publicly accessible (no auth required)? */
    public?: boolean;
    /** Which AppType does this route belong to? */
    appType?: AppType;
    /** RBAC permission code required to access this route */
    permission?: string;
    /** Which module does this route belong to? */
    moduleKey?: string;
  }
}

export enum AppType {
  ADMIN = 'ADMIN',
}

const adminPublicMeta = { public: true, appType: AppType.ADMIN };
const adminPrivateMeta = { public: false, appType: AppType.ADMIN };

/**
 * Helper: buat route meta dengan RBAC permission.
 * Otomatis mengeset appType ADMIN dan public: false.
 *
 * @example
 * meta: { ...adminPermissionMeta('employee.employee-list.view'), moduleKey: 'employee' }
 */
const adminPermissionMeta = (permission: string) => ({
  public: false,
  appType: AppType.ADMIN,
  permission,
});

export const ADMIN_ACCESS_TOKEN = 'admin-access-token';

const appTypeAccessTokens = {
  [AppType.ADMIN]: ADMIN_ACCESS_TOKEN,
};

const appTypeDefaultRoutes = {
  [AppType.ADMIN]: '/sign-in',
};

const appTypeHomeRoutes = {
  [AppType.ADMIN]: '/',
};

const appTypePrefixApiUrl = {
  [AppType.ADMIN]: '/api/hcadmin/',
};

export {
  adminPublicMeta,
  adminPrivateMeta,
  adminPermissionMeta,
  appTypeAccessTokens,
  appTypeDefaultRoutes,
  appTypeHomeRoutes,
  appTypePrefixApiUrl,
};
