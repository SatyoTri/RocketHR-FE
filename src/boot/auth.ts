import { AppType } from '@/router/app-type';
import { useAppStore } from '@/stores/app/app-store';
import { useAuthStore } from '@/stores/authentication/auth-store';
import { useUserStore } from '@/stores/user/user-store';

export default function registerAuthRouterGuard(router: any) {
  router.beforeEach(async (to: any, _from: any, next: any) => {
    const authStore = useAuthStore();
    const appStore = useAppStore();
    const userStore = useUserStore();

    const isPublic = to.meta?.public as boolean | undefined;
    const appType = to.meta?.appType as AppType | undefined;
    const requiredPermission = to.meta?.permission as string | undefined;
    const requiresSuperAdmin = to.meta?.requiresSuperAdmin as
      | boolean
      | undefined;

    if (appType) {
      appStore.setAppType(appType);
    }

    if (isPublic) {
      next();
      return;
    }

    let isAuthenticated = authStore.authenticationTokenFromCookie();
    if (!isAuthenticated && authStore.getRefreshTokenFromCookie()) {
      try {
        await authStore.refreshAccessToken();
        isAuthenticated = authStore.authenticationTokenFromCookie();
      } catch {
        isAuthenticated = false;
      }
    }

    if (!isAuthenticated) {
      next(appStore.getDefaultRoute());
      return;
    }

    try {
      await authStore.initializeSession();
    } catch {
      authStore.removeToken();
      next(appStore.getDefaultRoute());
      return;
    }

    if (requiresSuperAdmin && !authStore.isSuperAdmin) {
      next({ name: 'forbidden' });
      return;
    }

    if (
      requiredPermission &&
      !authStore.isSuperAdmin &&
      !userStore.hasPermission(requiredPermission)
    ) {
      next({ name: 'forbidden' });
      return;
    }

    next();
  });
}
