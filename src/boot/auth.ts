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

    // Set app type berdasarkan route
    if (appType) {
      appStore.setAppType(appType);
    }

    // 1. Route public → langsung lanjutkan
    if (isPublic) {
      next();
      return;
    }

    // 2. Cek autentikasi dari cookie
    const isAuthenticated = authStore.authenticationTokenFromCookie();
    if (!isAuthenticated) {
      next(appStore.getDefaultRoute());
      return;
    }

    // 3. Lazy-load permissions jika belum pernah di-load
    //    Gunakan `permissionsLoaded` bukan `permissions.length`
    //    agar tidak salah skip ketika user memang tidak punya permission apapun
    if (!userStore.permissionsLoaded) {
      try {
        await userStore.loadMyPermission();
      } catch {
        authStore.removeToken();
        next(appStore.getDefaultRoute());
        return;
      }
    }

    // 4. Cek RBAC permission jika route memiliki `meta.permission`
    if (requiredPermission && !userStore.hasPermission(requiredPermission)) {
      next({ name: 'forbidden' });
      return;
    }

    next();
  });
}
